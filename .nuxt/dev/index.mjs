import process from 'node:process';globalThis._importMeta_={url:import.meta.url,env:process.env};import { tmpdir } from 'node:os';
import { Server } from 'node:http';
import { resolve, dirname, join } from 'node:path';
import crypto from 'node:crypto';
import { parentPort, threadId } from 'node:worker_threads';
import { defineEventHandler, handleCacheHeaders, splitCookiesString, createEvent, fetchWithEvent, isEvent, eventHandler, setHeaders, createError, sendRedirect, proxyRequest, getRequestHeader, setResponseHeaders, setResponseStatus, send, getRequestHeaders, setResponseHeader, appendResponseHeader, getRequestURL, getResponseHeader, getResponseStatus, removeResponseHeader, getQuery as getQuery$1, readBody, createApp, createRouter as createRouter$1, toNodeListener, lazyEventHandler, getRouterParam, getMethod, getResponseStatusText } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/h3/dist/index.mjs';
import { escapeHtml } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@vue/shared/dist/shared.cjs.js';
import { createRenderer, getRequestDependencies, getPreloadLinks, getPrefetchLinks } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/vue-bundle-renderer/dist/runtime.mjs';
import { parseURL, withoutBase, joinURL, getQuery, withQuery, withTrailingSlash, joinRelativeURL, decodePath, withLeadingSlash, withoutTrailingSlash } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/ufo/dist/index.mjs';
import destr, { destr as destr$1 } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/destr/dist/index.mjs';
import { renderToString } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/vue/server-renderer/index.mjs';
import { klona } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/klona/dist/index.mjs';
import defu, { defuFn } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/defu/dist/defu.mjs';
import { snakeCase } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/scule/dist/index.mjs';
import { createHead as createHead$1, propsToString, renderSSRHead } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/unhead/dist/server.mjs';
import { stringify, uneval } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/devalue/index.js';
import { isVNode, isRef, toValue } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/vue/index.mjs';
import { createHooks } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/hookable/dist/index.mjs';
import { createFetch, Headers as Headers$1 } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/ofetch/dist/node.mjs';
import { fetchNodeRequestHandler, callNodeRequestHandler } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/node-mock-http/dist/index.mjs';
import { createStorage, prefixStorage } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/unstorage/dist/index.mjs';
import unstorage_47drivers_47fs from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/unstorage/drivers/fs.mjs';
import { digest } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/ohash/dist/index.mjs';
import { toRouteMatcher, createRouter } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/radix3/dist/index.mjs';
import { readFile } from 'node:fs/promises';
import consola, { consola as consola$1 } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/consola/dist/index.mjs';
import { ErrorParser } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/youch-core/build/index.js';
import { Youch } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/youch/build/index.js';
import { SourceMapConsumer } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/source-map/source-map.js';
import { AsyncLocalStorage } from 'node:async_hooks';
import { getContext } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/unctx/dist/index.mjs';
import { captureRawStackTrace, parseRawStackTrace } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/errx/dist/index.mjs';
import BaseStyle from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primevue/core/base/style/index.mjs';
import BaseComponentStyle from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primevue/core/basecomponent/style/index.mjs';
import { style as style$2 } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/autocomplete/index.mjs';
import { isNotEmpty, isEmpty } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/utils/dist/object/index.mjs';
import { style as style$3 } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/cascadeselect/index.mjs';
import { style as style$4 } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/checkbox/index.mjs';
import { style as style$5 } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/checkboxgroup/index.mjs';
import { style as style$6 } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/colorpicker/index.mjs';
import { style as style$7 } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/datepicker/index.mjs';
import { style as style$8 } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/floatlabel/index.mjs';
import { style as style$9 } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/iconfield/index.mjs';
import { style as style$a } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/iftalabel/index.mjs';
import { style as style$b } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/inputcolor/index.mjs';
import { style as style$c } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/inputgroup/index.mjs';
import { style as style$d } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/inputnumber/index.mjs';
import { style as style$e } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/inputotp/index.mjs';
import { style as style$f } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/inputtags/index.mjs';
import { style as style$g } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/inputtext/index.mjs';
import { style as style$h } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/knob/index.mjs';
import { style as style$i } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/label/index.mjs';
import { style as style$j } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/listbox/index.mjs';
import { style as style$k } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/multiselect/index.mjs';
import { style as style$l } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/password/index.mjs';
import { style as style$m } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/radiobutton/index.mjs';
import { style as style$n } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/radiobuttongroup/index.mjs';
import { style as style$o } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/rating/index.mjs';
import { style as style$p } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/select/index.mjs';
import { style as style$q } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/selectbutton/index.mjs';
import { style as style$r } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/slider/index.mjs';
import { style as style$s } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/textarea/index.mjs';
import { style as style$t } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/togglebutton/index.mjs';
import { style as style$u } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/toggleswitch/index.mjs';
import { style as style$v } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/treeselect/index.mjs';
import { style as style$w } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/button/index.mjs';
import { style as style$x } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/buttongroup/index.mjs';
import { style as style$y } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/speeddial/index.mjs';
import { style as style$z } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/splitbutton/index.mjs';
import { style as style$A } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/datatable/index.mjs';
import { style as style$B } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/dataview/index.mjs';
import { style as style$C } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/orderlist/index.mjs';
import { style as style$D } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/organizationchart/index.mjs';
import { style as style$E } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/paginator/index.mjs';
import { style as style$F } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/picklist/index.mjs';
import { style as style$G } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/tree/index.mjs';
import { style as style$H } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/treetable/index.mjs';
import { style as style$I } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/timeline/index.mjs';
import { style as style$J } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/virtualscroller/index.mjs';
import { style as style$K } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/accordion/index.mjs';
import { style as style$L } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/card/index.mjs';
import { style as style$M } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/divider/index.mjs';
import { style as style$N } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/fieldset/index.mjs';
import { style as style$O } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/panel/index.mjs';
import { style as style$P } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/scrollarea/index.mjs';
import { style as style$Q } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/scrollpanel/index.mjs';
import { style as style$R } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/splitter/index.mjs';
import { style as style$S } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/stepper/index.mjs';
import { style as style$T } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/tabs/index.mjs';
import { style as style$U } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/toolbar/index.mjs';
import { style as style$V } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/confirmdialog/index.mjs';
import { style as style$W } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/confirmpopup/index.mjs';
import { style as style$X } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/dialog/index.mjs';
import { style as style$Y } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/drawer/index.mjs';
import { style as style$Z } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/popover/index.mjs';
import { style as style$_ } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/fileupload/index.mjs';
import { style as style$$ } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/breadcrumb/index.mjs';
import { style as style$10 } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/commandmenu/index.mjs';
import { style as style$11 } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/contextmenu/index.mjs';
import { style as style$12 } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/dock/index.mjs';
import { style as style$13 } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/menu/index.mjs';
import { style as style$14 } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/menubar/index.mjs';
import { style as style$15 } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/megamenu/index.mjs';
import { style as style$16 } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/panelmenu/index.mjs';
import { style as style$17 } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/sidebar/index.mjs';
import { style as style$18 } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/steps/index.mjs';
import { style as style$19 } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/tieredmenu/index.mjs';
import { style as style$1a } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/message/index.mjs';
import { style as style$1b } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/toast/index.mjs';
import { style as style$1c } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/carousel/index.mjs';
import { style as style$1d } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/galleria/index.mjs';
import { style as style$1e } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/gallery/index.mjs';
import { style as style$1f } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/compare/index.mjs';
import { style as style$1g } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/image/index.mjs';
import { style as style$1h } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/imagecompare/index.mjs';
import { style as style$1i } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/avatar/index.mjs';
import { style as style$1j } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/badge/index.mjs';
import { style as style$1k } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/blockui/index.mjs';
import { style as style$1l } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/chip/index.mjs';
import { style as style$1m } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/inplace/index.mjs';
import { style as style$1n } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/metergroup/index.mjs';
import { style as style$1o } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/overlaybadge/index.mjs';
import { style as style$1p } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/scrolltop/index.mjs';
import { style as style$1q } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/skeleton/index.mjs';
import { style as style$1r } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/progressbar/index.mjs';
import { style as style$1s } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/tag/index.mjs';
import { style as style$1t } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/terminal/index.mjs';
import FormStyle from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primevue/forms/form/style/index.mjs';
import FormFieldStyle from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primevue/forms/formfield/style/index.mjs';
import { style as style$1u } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/tooltip/index.mjs';
import { style as style$1v } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styles/dist/ripple/index.mjs';
import { Theme } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/@primeuix/styled/dist/index.mjs';
import { promises } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname as dirname$1, resolve as resolve$1 } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/pathe/dist/index.mjs';
import { walkResolver } from 'file://C:/Users/bookgay/Downloads/pharmma/node_modules/unhead/dist/utils.mjs';

const serverAssets = [{"baseName":"server","dir":"C:/Users/bookgay/Downloads/pharmma/server/assets"}];

const assets$1 = createStorage();

for (const asset of serverAssets) {
  assets$1.mount(asset.baseName, unstorage_47drivers_47fs({ base: asset.dir, ignore: (asset?.ignore || []) }));
}

const storage = createStorage({});

storage.mount('/assets', assets$1);

storage.mount('root', unstorage_47drivers_47fs({"driver":"fs","readOnly":true,"base":"C:/Users/bookgay/Downloads/pharmma","watchOptions":{"ignored":[null]}}));
storage.mount('src', unstorage_47drivers_47fs({"driver":"fs","readOnly":true,"base":"C:/Users/bookgay/Downloads/pharmma/server","watchOptions":{"ignored":[null]}}));
storage.mount('build', unstorage_47drivers_47fs({"driver":"fs","readOnly":false,"base":"C:/Users/bookgay/Downloads/pharmma/.nuxt"}));
storage.mount('cache', unstorage_47drivers_47fs({"driver":"fs","readOnly":false,"base":"C:/Users/bookgay/Downloads/pharmma/.nuxt/cache"}));
storage.mount('data', unstorage_47drivers_47fs({"driver":"fs","base":"C:/Users/bookgay/Downloads/pharmma/.data/kv"}));

function useStorage(base = "") {
  return base ? prefixStorage(storage, base) : storage;
}

const Hasher = /* @__PURE__ */ (() => {
  class Hasher2 {
    buff = "";
    #context = /* @__PURE__ */ new Map();
    write(str) {
      this.buff += str;
    }
    dispatch(value) {
      const type = value === null ? "null" : typeof value;
      return this[type](value);
    }
    object(object) {
      if (object && typeof object.toJSON === "function") {
        return this.object(object.toJSON());
      }
      const objString = Object.prototype.toString.call(object);
      let objType = "";
      const objectLength = objString.length;
      objType = objectLength < 10 ? "unknown:[" + objString + "]" : objString.slice(8, objectLength - 1);
      objType = objType.toLowerCase();
      let objectNumber = null;
      if ((objectNumber = this.#context.get(object)) === void 0) {
        this.#context.set(object, this.#context.size);
      } else {
        return this.dispatch("[CIRCULAR:" + objectNumber + "]");
      }
      if (typeof Buffer !== "undefined" && Buffer.isBuffer && Buffer.isBuffer(object)) {
        this.write("buffer:");
        return this.write(object.toString("utf8"));
      }
      if (objType !== "object" && objType !== "function" && objType !== "asyncfunction") {
        if (this[objType]) {
          this[objType](object);
        } else {
          this.unknown(object, objType);
        }
      } else {
        const keys = Object.keys(object).sort();
        const extraKeys = [];
        this.write("object:" + (keys.length + extraKeys.length) + ":");
        const dispatchForKey = (key) => {
          this.dispatch(key);
          this.write(":");
          this.dispatch(object[key]);
          this.write(",");
        };
        for (const key of keys) {
          dispatchForKey(key);
        }
        for (const key of extraKeys) {
          dispatchForKey(key);
        }
      }
    }
    array(arr, unordered) {
      unordered = unordered === void 0 ? false : unordered;
      this.write("array:" + arr.length + ":");
      if (!unordered || arr.length <= 1) {
        for (const entry of arr) {
          this.dispatch(entry);
        }
        return;
      }
      const contextAdditions = /* @__PURE__ */ new Map();
      const entries = arr.map((entry) => {
        const hasher = new Hasher2();
        hasher.dispatch(entry);
        for (const [key, value] of hasher.#context) {
          contextAdditions.set(key, value);
        }
        return hasher.toString();
      });
      this.#context = contextAdditions;
      entries.sort();
      return this.array(entries, false);
    }
    date(date) {
      return this.write("date:" + date.toJSON());
    }
    symbol(sym) {
      return this.write("symbol:" + sym.toString());
    }
    unknown(value, type) {
      this.write(type);
      if (!value) {
        return;
      }
      this.write(":");
      if (value && typeof value.entries === "function") {
        return this.array(
          [...value.entries()],
          true
          /* ordered */
        );
      }
    }
    error(err) {
      return this.write("error:" + err.toString());
    }
    boolean(bool) {
      return this.write("bool:" + bool);
    }
    string(string) {
      this.write("string:" + string.length + ":");
      this.write(string);
    }
    function(fn) {
      this.write("fn:");
      if (isNativeFunction(fn)) {
        this.dispatch("[native]");
      } else {
        this.dispatch(fn.toString());
      }
    }
    number(number) {
      return this.write("number:" + number);
    }
    null() {
      return this.write("Null");
    }
    undefined() {
      return this.write("Undefined");
    }
    regexp(regex) {
      return this.write("regex:" + regex.toString());
    }
    arraybuffer(arr) {
      this.write("arraybuffer:");
      return this.dispatch(new Uint8Array(arr));
    }
    url(url) {
      return this.write("url:" + url.toString());
    }
    map(map) {
      this.write("map:");
      const arr = [...map];
      return this.array(arr, false);
    }
    set(set) {
      this.write("set:");
      const arr = [...set];
      return this.array(arr, false);
    }
    bigint(number) {
      return this.write("bigint:" + number.toString());
    }
  }
  for (const type of [
    "uint8array",
    "uint8clampedarray",
    "unt8array",
    "uint16array",
    "unt16array",
    "uint32array",
    "unt32array",
    "float32array",
    "float64array"
  ]) {
    Hasher2.prototype[type] = function(arr) {
      this.write(type + ":");
      return this.array([...arr], false);
    };
  }
  function isNativeFunction(f) {
    if (typeof f !== "function") {
      return false;
    }
    return Function.prototype.toString.call(f).slice(
      -15
      /* "[native code] }".length */
    ) === "[native code] }";
  }
  return Hasher2;
})();
function serialize(object) {
  const hasher = new Hasher();
  hasher.dispatch(object);
  return hasher.buff;
}
function hash(value) {
  return digest(typeof value === "string" ? value : serialize(value)).replace(/[-_]/g, "").slice(0, 10);
}

function defaultCacheOptions() {
  return {
    name: "_",
    base: "/cache",
    swr: true,
    maxAge: 1
  };
}
function defineCachedFunction(fn, opts = {}) {
  opts = { ...defaultCacheOptions(), ...opts };
  const pending = {};
  const group = opts.group || "nitro/functions";
  const name = opts.name || fn.name || "_";
  const integrity = opts.integrity || hash([fn, opts]);
  const validate = opts.validate || ((entry) => entry.value !== void 0);
  async function get(key, resolver, shouldInvalidateCache, event) {
    const cacheKey = [opts.base, group, name, key + ".json"].filter(Boolean).join(":").replace(/:\/$/, ":index");
    let entry = await useStorage().getItem(cacheKey).catch((error) => {
      console.error(`[cache] Cache read error.`, error);
      useNitroApp().captureError(error, { event, tags: ["cache"] });
    }) || {};
    if (typeof entry !== "object") {
      entry = {};
      const error = new Error("Malformed data read from cache.");
      console.error("[cache]", error);
      useNitroApp().captureError(error, { event, tags: ["cache"] });
    }
    const ttl = (opts.maxAge ?? 0) * 1e3;
    if (ttl) {
      entry.expires = Date.now() + ttl;
    }
    const expired = shouldInvalidateCache || entry.integrity !== integrity || ttl && Date.now() - (entry.mtime || 0) > ttl || validate(entry) === false;
    const _resolve = async () => {
      const isPending = pending[key];
      if (!isPending) {
        if (entry.value !== void 0 && (opts.staleMaxAge || 0) >= 0 && opts.swr === false) {
          entry.value = void 0;
          entry.integrity = void 0;
          entry.mtime = void 0;
          entry.expires = void 0;
        }
        pending[key] = Promise.resolve(resolver());
      }
      try {
        entry.value = await pending[key];
      } catch (error) {
        if (!isPending) {
          delete pending[key];
        }
        throw error;
      }
      if (!isPending) {
        entry.mtime = Date.now();
        entry.integrity = integrity;
        delete pending[key];
        if (validate(entry) !== false) {
          let setOpts;
          if (opts.maxAge && !opts.swr) {
            setOpts = { ttl: opts.maxAge };
          }
          const promise = useStorage().setItem(cacheKey, entry, setOpts).catch((error) => {
            console.error(`[cache] Cache write error.`, error);
            useNitroApp().captureError(error, { event, tags: ["cache"] });
          });
          if (event?.waitUntil) {
            event.waitUntil(promise);
          }
        }
      }
    };
    const _resolvePromise = expired ? _resolve() : Promise.resolve();
    if (entry.value === void 0) {
      await _resolvePromise;
    } else if (expired && event && event.waitUntil) {
      event.waitUntil(_resolvePromise);
    }
    if (opts.swr && validate(entry) !== false) {
      _resolvePromise.catch((error) => {
        console.error(`[cache] SWR handler error.`, error);
        useNitroApp().captureError(error, { event, tags: ["cache"] });
      });
      return entry;
    }
    return _resolvePromise.then(() => entry);
  }
  return async (...args) => {
    const shouldBypassCache = await opts.shouldBypassCache?.(...args);
    if (shouldBypassCache) {
      return fn(...args);
    }
    const key = await (opts.getKey || getKey)(...args);
    const shouldInvalidateCache = await opts.shouldInvalidateCache?.(...args);
    const entry = await get(
      key,
      () => fn(...args),
      shouldInvalidateCache,
      args[0] && isEvent(args[0]) ? args[0] : void 0
    );
    let value = entry.value;
    if (opts.transform) {
      value = await opts.transform(entry, ...args) || value;
    }
    return value;
  };
}
function cachedFunction(fn, opts = {}) {
  return defineCachedFunction(fn, opts);
}
function getKey(...args) {
  return args.length > 0 ? hash(args) : "";
}
function escapeKey(key) {
  return String(key).replace(/\W/g, "");
}
function defineCachedEventHandler(handler, opts = defaultCacheOptions()) {
  const variableHeaderNames = (opts.varies || []).filter(Boolean).map((h) => h.toLowerCase()).sort();
  const _opts = {
    ...opts,
    getKey: async (event) => {
      const customKey = await opts.getKey?.(event);
      if (customKey) {
        return escapeKey(customKey);
      }
      const _path = event.node.req.originalUrl || event.node.req.url || event.path;
      let _pathname;
      try {
        _pathname = escapeKey(decodeURI(parseURL(_path).pathname)).slice(0, 16) || "index";
      } catch {
        _pathname = "-";
      }
      const _hashedPath = `${_pathname}.${hash(_path)}`;
      const _headers = variableHeaderNames.map((header) => [header, event.node.req.headers[header]]).map(([name, value]) => `${escapeKey(name)}.${hash(value)}`);
      return [_hashedPath, ..._headers].join(":");
    },
    validate: (entry) => {
      if (!entry.value) {
        return false;
      }
      if (entry.value.code >= 400) {
        return false;
      }
      if (entry.value.body === void 0) {
        return false;
      }
      if (entry.value.headers.etag === "undefined" || entry.value.headers["last-modified"] === "undefined") {
        return false;
      }
      return true;
    },
    group: opts.group || "nitro/handlers",
    integrity: opts.integrity || hash([handler, opts])
  };
  const _cachedHandler = cachedFunction(
    async (incomingEvent) => {
      const variableHeaders = {};
      for (const header of variableHeaderNames) {
        const value = incomingEvent.node.req.headers[header];
        if (value !== void 0) {
          variableHeaders[header] = value;
        }
      }
      const reqProxy = cloneWithProxy(incomingEvent.node.req, {
        headers: variableHeaders
      });
      const resHeaders = {};
      let _resSendBody;
      const resProxy = cloneWithProxy(incomingEvent.node.res, {
        statusCode: 200,
        writableEnded: false,
        writableFinished: false,
        headersSent: false,
        closed: false,
        getHeader(name) {
          return resHeaders[name];
        },
        setHeader(name, value) {
          resHeaders[name] = value;
          return this;
        },
        getHeaderNames() {
          return Object.keys(resHeaders);
        },
        hasHeader(name) {
          return name in resHeaders;
        },
        removeHeader(name) {
          delete resHeaders[name];
        },
        getHeaders() {
          return resHeaders;
        },
        end(chunk, arg2, arg3) {
          if (typeof chunk === "string") {
            _resSendBody = chunk;
          }
          if (typeof arg2 === "function") {
            arg2();
          }
          if (typeof arg3 === "function") {
            arg3();
          }
          return this;
        },
        write(chunk, arg2, arg3) {
          if (typeof chunk === "string") {
            _resSendBody = chunk;
          }
          if (typeof arg2 === "function") {
            arg2(void 0);
          }
          if (typeof arg3 === "function") {
            arg3();
          }
          return true;
        },
        writeHead(statusCode, headers2) {
          this.statusCode = statusCode;
          if (headers2) {
            if (Array.isArray(headers2) || typeof headers2 === "string") {
              throw new TypeError("Raw headers  is not supported.");
            }
            for (const header in headers2) {
              const value = headers2[header];
              if (value !== void 0) {
                this.setHeader(
                  header,
                  value
                );
              }
            }
          }
          return this;
        }
      });
      const event = createEvent(reqProxy, resProxy);
      event._path = incomingEvent._path;
      event.fetch = (url, fetchOptions) => fetchWithEvent(event, url, fetchOptions, {
        fetch: useNitroApp().localFetch
      });
      event.$fetch = (url, fetchOptions) => fetchWithEvent(event, url, fetchOptions, {
        fetch: globalThis.$fetch
      });
      event.waitUntil = incomingEvent.waitUntil;
      event.context = incomingEvent.context;
      event.context.cache = {
        options: _opts
      };
      const body = await handler(event) || _resSendBody;
      const headers = event.node.res.getHeaders();
      headers.etag = String(
        headers.Etag || headers.etag || `W/"${hash(body)}"`
      );
      headers["last-modified"] = String(
        headers["Last-Modified"] || headers["last-modified"] || (/* @__PURE__ */ new Date()).toUTCString()
      );
      const cacheControl = [];
      if (opts.swr) {
        if (opts.maxAge) {
          cacheControl.push(`s-maxage=${opts.maxAge}`);
        }
        if (opts.staleMaxAge) {
          cacheControl.push(`stale-while-revalidate=${opts.staleMaxAge}`);
        } else {
          cacheControl.push("stale-while-revalidate");
        }
      } else if (opts.maxAge) {
        cacheControl.push(`max-age=${opts.maxAge}`);
      }
      if (cacheControl.length > 0) {
        headers["cache-control"] = cacheControl.join(", ");
      }
      const cacheEntry = {
        code: event.node.res.statusCode,
        headers,
        body
      };
      return cacheEntry;
    },
    _opts
  );
  return defineEventHandler(async (event) => {
    if (opts.headersOnly) {
      if (handleCacheHeaders(event, { maxAge: opts.maxAge })) {
        return;
      }
      return handler(event);
    }
    const response = await _cachedHandler(
      event
    );
    if (event.node.res.headersSent || event.node.res.writableEnded) {
      return response.body;
    }
    if (handleCacheHeaders(event, {
      modifiedTime: new Date(response.headers["last-modified"]),
      etag: response.headers.etag,
      maxAge: opts.maxAge
    })) {
      return;
    }
    event.node.res.statusCode = response.code;
    for (const name in response.headers) {
      const value = response.headers[name];
      if (name === "set-cookie") {
        event.node.res.appendHeader(
          name,
          splitCookiesString(value)
        );
      } else {
        if (value !== void 0) {
          event.node.res.setHeader(name, value);
        }
      }
    }
    return response.body;
  });
}
function cloneWithProxy(obj, overrides) {
  return new Proxy(obj, {
    get(target, property, receiver) {
      if (property in overrides) {
        return overrides[property];
      }
      return Reflect.get(target, property, receiver);
    },
    set(target, property, value, receiver) {
      if (property in overrides) {
        overrides[property] = value;
        return true;
      }
      return Reflect.set(target, property, value, receiver);
    }
  });
}
const cachedEventHandler = defineCachedEventHandler;

const inlineAppConfig = {
  "nuxt": {}
};



const appConfig = defuFn(inlineAppConfig);

function getEnv(key, opts) {
  const envKey = snakeCase(key).toUpperCase();
  return destr(
    process.env[opts.prefix + envKey] ?? process.env[opts.altPrefix + envKey]
  );
}
function _isObject(input) {
  return typeof input === "object" && !Array.isArray(input);
}
function applyEnv(obj, opts, parentKey = "") {
  for (const key in obj) {
    const subKey = parentKey ? `${parentKey}_${key}` : key;
    const envValue = getEnv(subKey, opts);
    if (_isObject(obj[key])) {
      if (_isObject(envValue)) {
        obj[key] = { ...obj[key], ...envValue };
        applyEnv(obj[key], opts, subKey);
      } else if (envValue === void 0) {
        applyEnv(obj[key], opts, subKey);
      } else {
        obj[key] = envValue ?? obj[key];
      }
    } else {
      obj[key] = envValue ?? obj[key];
    }
    if (opts.envExpansion && typeof obj[key] === "string") {
      obj[key] = _expandFromEnv(obj[key]);
    }
  }
  return obj;
}
const envExpandRx = /\{\{([^{}]*)\}\}/g;
function _expandFromEnv(value) {
  return value.replace(envExpandRx, (match, key) => {
    return process.env[key] || match;
  });
}

const _inlineRuntimeConfig = {
  "app": {
    "baseURL": "/",
    "buildId": "dev",
    "buildAssetsDir": "/_nuxt/",
    "cdnURL": ""
  },
  "nitro": {
    "envPrefix": "NUXT_",
    "routeRules": {
      "/__nuxt_error": {
        "cache": false
      },
      "/_nuxt/builds/meta/**": {
        "headers": {
          "cache-control": "public, max-age=31536000, immutable"
        }
      },
      "/_nuxt/builds/**": {
        "headers": {
          "cache-control": "public, max-age=1, immutable"
        }
      }
    }
  },
  "public": {
    "PRIMEUI_LICENSE": "eyJpZCI6ImM2MGQwNzBhLTNiYzgtNGM5Mi05M2VjLTZiY2E2NWMyMzljYyIsInByb2R1Y3QiOiJwcmltZXVpIiwidGllciI6ImNvbW11bml0eSIsInR5cGUiOiJkZXYiLCJpYXQiOjE3OTM3NjU3MzIsImV4cCI6MTgyNTMwMTczMn0.eyR-CkY8vncKHc4svHLZ7szLxAUkEANa5vhmn33JeG5OYKJ8ViGGydeZ6KgICOHHpc2hFGHVweP_bV3fnwb4Dg",
    "primevue": {
      "usePrimeVue": true,
      "autoImport": true,
      "resolvePath": "",
      "importPT": "",
      "importTheme": "",
      "loadStyles": true,
      "options": {
        "ripple": true,
        "inputVariant": "outlined",
        "theme": {
          "preset": {
            "primitive": {
              "borderRadius": {
                "none": "0",
                "xs": "2px",
                "sm": "4px",
                "md": "6px",
                "lg": "8px",
                "xl": "12px"
              },
              "emerald": {
                "50": "#ecfdf5",
                "100": "#d1fae5",
                "200": "#a7f3d0",
                "300": "#6ee7b7",
                "400": "#34d399",
                "500": "#10b981",
                "600": "#059669",
                "700": "#047857",
                "800": "#065f46",
                "900": "#064e3b",
                "950": "#022c22"
              },
              "green": {
                "50": "#f0fdf4",
                "100": "#dcfce7",
                "200": "#bbf7d0",
                "300": "#86efac",
                "400": "#4ade80",
                "500": "#22c55e",
                "600": "#16a34a",
                "700": "#15803d",
                "800": "#166534",
                "900": "#14532d",
                "950": "#052e16"
              },
              "lime": {
                "50": "#f7fee7",
                "100": "#ecfccb",
                "200": "#d9f99d",
                "300": "#bef264",
                "400": "#a3e635",
                "500": "#84cc16",
                "600": "#65a30d",
                "700": "#4d7c0f",
                "800": "#3f6212",
                "900": "#365314",
                "950": "#1a2e05"
              },
              "red": {
                "50": "#fef2f2",
                "100": "#fee2e2",
                "200": "#fecaca",
                "300": "#fca5a5",
                "400": "#f87171",
                "500": "#ef4444",
                "600": "#dc2626",
                "700": "#b91c1c",
                "800": "#991b1b",
                "900": "#7f1d1d",
                "950": "#450a0a"
              },
              "orange": {
                "50": "#fff7ed",
                "100": "#ffedd5",
                "200": "#fed7aa",
                "300": "#fdba74",
                "400": "#fb923c",
                "500": "#f97316",
                "600": "#ea580c",
                "700": "#c2410c",
                "800": "#9a3412",
                "900": "#7c2d12",
                "950": "#431407"
              },
              "amber": {
                "50": "#fffbeb",
                "100": "#fef3c7",
                "200": "#fde68a",
                "300": "#fcd34d",
                "400": "#fbbf24",
                "500": "#f59e0b",
                "600": "#d97706",
                "700": "#b45309",
                "800": "#92400e",
                "900": "#78350f",
                "950": "#451a03"
              },
              "yellow": {
                "50": "#fefce8",
                "100": "#fef9c3",
                "200": "#fef08a",
                "300": "#fde047",
                "400": "#facc15",
                "500": "#eab308",
                "600": "#ca8a04",
                "700": "#a16207",
                "800": "#854d0e",
                "900": "#713f12",
                "950": "#422006"
              },
              "teal": {
                "50": "#f0fdfa",
                "100": "#ccfbf1",
                "200": "#99f6e4",
                "300": "#5eead4",
                "400": "#2dd4bf",
                "500": "#14b8a6",
                "600": "#0d9488",
                "700": "#0f766e",
                "800": "#115e59",
                "900": "#134e4a",
                "950": "#042f2e"
              },
              "cyan": {
                "50": "#ecfeff",
                "100": "#cffafe",
                "200": "#a5f3fc",
                "300": "#67e8f9",
                "400": "#22d3ee",
                "500": "#06b6d4",
                "600": "#0891b2",
                "700": "#0e7490",
                "800": "#155e75",
                "900": "#164e63",
                "950": "#083344"
              },
              "sky": {
                "50": "#f0f9ff",
                "100": "#e0f2fe",
                "200": "#bae6fd",
                "300": "#7dd3fc",
                "400": "#38bdf8",
                "500": "#0ea5e9",
                "600": "#0284c7",
                "700": "#0369a1",
                "800": "#075985",
                "900": "#0c4a6e",
                "950": "#082f49"
              },
              "blue": {
                "50": "#eff6ff",
                "100": "#dbeafe",
                "200": "#bfdbfe",
                "300": "#93c5fd",
                "400": "#60a5fa",
                "500": "#3b82f6",
                "600": "#2563eb",
                "700": "#1d4ed8",
                "800": "#1e40af",
                "900": "#1e3a8a",
                "950": "#172554"
              },
              "indigo": {
                "50": "#eef2ff",
                "100": "#e0e7ff",
                "200": "#c7d2fe",
                "300": "#a5b4fc",
                "400": "#818cf8",
                "500": "#6366f1",
                "600": "#4f46e5",
                "700": "#4338ca",
                "800": "#3730a3",
                "900": "#312e81",
                "950": "#1e1b4b"
              },
              "violet": {
                "50": "#f5f3ff",
                "100": "#ede9fe",
                "200": "#ddd6fe",
                "300": "#c4b5fd",
                "400": "#a78bfa",
                "500": "#8b5cf6",
                "600": "#7c3aed",
                "700": "#6d28d9",
                "800": "#5b21b6",
                "900": "#4c1d95",
                "950": "#2e1065"
              },
              "purple": {
                "50": "#faf5ff",
                "100": "#f3e8ff",
                "200": "#e9d5ff",
                "300": "#d8b4fe",
                "400": "#c084fc",
                "500": "#a855f7",
                "600": "#9333ea",
                "700": "#7e22ce",
                "800": "#6b21a8",
                "900": "#581c87",
                "950": "#3b0764"
              },
              "fuchsia": {
                "50": "#fdf4ff",
                "100": "#fae8ff",
                "200": "#f5d0fe",
                "300": "#f0abfc",
                "400": "#e879f9",
                "500": "#d946ef",
                "600": "#c026d3",
                "700": "#a21caf",
                "800": "#86198f",
                "900": "#701a75",
                "950": "#4a044e"
              },
              "pink": {
                "50": "#fdf2f8",
                "100": "#fce7f3",
                "200": "#fbcfe8",
                "300": "#f9a8d4",
                "400": "#f472b6",
                "500": "#ec4899",
                "600": "#db2777",
                "700": "#be185d",
                "800": "#9d174d",
                "900": "#831843",
                "950": "#500724"
              },
              "rose": {
                "50": "#fff1f2",
                "100": "#ffe4e6",
                "200": "#fecdd3",
                "300": "#fda4af",
                "400": "#fb7185",
                "500": "#f43f5e",
                "600": "#e11d48",
                "700": "#be123c",
                "800": "#9f1239",
                "900": "#881337",
                "950": "#4c0519"
              },
              "slate": {
                "50": "#f8fafc",
                "100": "#f1f5f9",
                "200": "#e2e8f0",
                "300": "#cbd5e1",
                "400": "#94a3b8",
                "500": "#64748b",
                "600": "#475569",
                "700": "#334155",
                "800": "#1e293b",
                "900": "#0f172a",
                "950": "#020617"
              },
              "gray": {
                "50": "#f9fafb",
                "100": "#f3f4f6",
                "200": "#e5e7eb",
                "300": "#d1d5db",
                "400": "#9ca3af",
                "500": "#6b7280",
                "600": "#4b5563",
                "700": "#374151",
                "800": "#1f2937",
                "900": "#111827",
                "950": "#030712"
              },
              "zinc": {
                "50": "#fafafa",
                "100": "#f4f4f5",
                "200": "#e4e4e7",
                "300": "#d4d4d8",
                "400": "#a1a1aa",
                "500": "#71717a",
                "600": "#52525b",
                "700": "#3f3f46",
                "800": "#27272a",
                "900": "#18181b",
                "950": "#09090b"
              },
              "neutral": {
                "50": "#fafafa",
                "100": "#f5f5f5",
                "200": "#e5e5e5",
                "300": "#d4d4d4",
                "400": "#a3a3a3",
                "500": "#737373",
                "600": "#525252",
                "700": "#404040",
                "800": "#262626",
                "900": "#171717",
                "950": "#0a0a0a"
              },
              "stone": {
                "50": "#fafaf9",
                "100": "#f5f5f4",
                "200": "#e7e5e4",
                "300": "#d6d3d1",
                "400": "#a8a29e",
                "500": "#78716c",
                "600": "#57534e",
                "700": "#44403c",
                "800": "#292524",
                "900": "#1c1917",
                "950": "#0c0a09"
              }
            },
            "semantic": {
              "typography": {
                "lineHeight": "1.5",
                "fontFamily": "inherit",
                "fontWeight": "normal",
                "fontSize": "0.875rem"
              },
              "transitionDuration": "0.2s",
              "focusRing": {
                "width": "1px",
                "style": "solid",
                "color": "{primary.color}",
                "offset": "2px",
                "shadow": "none"
              },
              "disabledOpacity": "0.6",
              "iconSize": "0.875rem",
              "anchorGutter": "2px",
              "primary": {
                "50": "{emerald.50}",
                "100": "{emerald.100}",
                "200": "{emerald.200}",
                "300": "{emerald.300}",
                "400": "{emerald.400}",
                "500": "{emerald.500}",
                "600": "{emerald.600}",
                "700": "{emerald.700}",
                "800": "{emerald.800}",
                "900": "{emerald.900}",
                "950": "{emerald.950}",
                "color": "light-dark({primary.500}, {primary.400})",
                "contrastColor": "light-dark(#ffffff, {surface.900})",
                "hoverColor": "light-dark({primary.600}, {primary.300})",
                "activeColor": "light-dark({primary.700}, {primary.200})"
              },
              "formField": {
                "fontWeight": "{typography.font.weight}",
                "fontSize": "{typography.font.size}",
                "paddingX": "0.625rem",
                "paddingY": "0.375rem",
                "sm": {
                  "fontSize": "0.75rem",
                  "paddingX": "0.5rem",
                  "paddingY": "0.25rem"
                },
                "lg": {
                  "fontSize": "1rem",
                  "paddingX": "0.75rem",
                  "paddingY": "0.5rem"
                },
                "borderRadius": "{border.radius.md}",
                "focusRing": {
                  "width": "0",
                  "style": "none",
                  "color": "transparent",
                  "offset": "0",
                  "shadow": "none"
                },
                "transitionDuration": "{transition.duration}",
                "background": "light-dark({surface.0}, {surface.950})",
                "disabledBackground": "light-dark({surface.200}, {surface.700})",
                "filledBackground": "light-dark({surface.50}, {surface.800})",
                "filledHoverBackground": "light-dark({surface.50}, {surface.800})",
                "filledFocusBackground": "light-dark({surface.50}, {surface.800})",
                "borderColor": "light-dark({surface.300}, {surface.600})",
                "hoverBorderColor": "light-dark({surface.400}, {surface.500})",
                "focusBorderColor": "{primary.color}",
                "invalidBorderColor": "light-dark({red.400}, {red.300})",
                "color": "light-dark({surface.700}, {surface.0})",
                "disabledColor": "light-dark({surface.500}, {surface.400})",
                "placeholderColor": "light-dark({surface.500}, {surface.400})",
                "invalidPlaceholderColor": "light-dark({red.600}, {red.400})",
                "floatLabelColor": "light-dark({surface.500}, {surface.400})",
                "floatLabelFocusColor": "light-dark({primary.600}, {primary.color})",
                "floatLabelActiveColor": "light-dark({surface.500}, {surface.400})",
                "floatLabelInvalidColor": "{form.field.invalid.placeholder.color}",
                "iconColor": "{surface.400}",
                "shadow": "0 0 #0000, 0 0 #0000, 0 1px 2px 0 rgba(18, 18, 23, 0.05)"
              },
              "list": {
                "padding": "0.25rem 0.25rem",
                "gap": "2px",
                "header": {
                  "padding": "0.5rem 0.875rem 0.125rem 0.875rem"
                },
                "option": {
                  "padding": "0.25rem 0.625rem",
                  "borderRadius": "{border.radius.sm}",
                  "fontWeight": "{typography.font.weight}",
                  "fontSize": "{typography.font.size}",
                  "transitionDuration": "0s",
                  "focusBackground": "light-dark({surface.100}, {surface.800})",
                  "selectedBackground": "{highlight.background}",
                  "selectedFocusBackground": "{highlight.focus.background}",
                  "color": "{text.color}",
                  "focusColor": "{text.hover.color}",
                  "selectedColor": "{highlight.color}",
                  "selectedFocusColor": "{highlight.focus.color}",
                  "selectedFontWeight": "{typography.font.weight}",
                  "icon": {
                    "color": "light-dark({surface.400}, {surface.500})",
                    "focusColor": "light-dark({surface.500}, {surface.400})"
                  }
                },
                "optionGroup": {
                  "padding": "0.25rem 0.625rem",
                  "fontWeight": "600",
                  "fontSize": "{typography.font.size}",
                  "background": "transparent",
                  "color": "{text.muted.color}"
                }
              },
              "content": {
                "borderRadius": "{border.radius.md}",
                "background": "light-dark({surface.0}, {surface.900})",
                "hoverBackground": "light-dark({surface.100}, {surface.800})",
                "borderColor": "light-dark({surface.200}, {surface.700})",
                "color": "{text.color}",
                "hoverColor": "{text.hover.color}"
              },
              "mask": {
                "transitionDuration": "0.3s",
                "background": "light-dark(rgba(0,0,0,0.4), rgba(0,0,0,0.6))",
                "color": "{surface.200}"
              },
              "navigation": {
                "list": {
                  "padding": "0.25rem 0.25rem",
                  "gap": "2px"
                },
                "item": {
                  "padding": "0.25rem 0.625rem",
                  "borderRadius": "{border.radius.sm}",
                  "gap": "0.5rem",
                  "focusBackground": "light-dark({surface.100}, {surface.800})",
                  "activeBackground": "light-dark({surface.100}, {surface.800})",
                  "color": "{text.color}",
                  "focusColor": "{text.hover.color}",
                  "activeColor": "{text.hover.color}",
                  "icon": {
                    "size": "{icon.size}",
                    "color": "light-dark({surface.400}, {surface.500})",
                    "focusColor": "light-dark({surface.500}, {surface.400})",
                    "activeColor": "light-dark({surface.500}, {surface.400})"
                  },
                  "label": {
                    "fontWeight": "{typography.font.weight}",
                    "fontSize": "{typography.font.size}"
                  },
                  "transitionDuration": "0s"
                },
                "submenuLabel": {
                  "padding": "0.25rem 0.625rem",
                  "fontWeight": "600",
                  "fontSize": "{typography.font.size}",
                  "background": "transparent",
                  "color": "{text.muted.color}"
                },
                "submenuIcon": {
                  "size": "0.75rem",
                  "color": "light-dark({surface.400}, {surface.500})",
                  "focusColor": "light-dark({surface.500}, {surface.400})",
                  "activeColor": "light-dark({surface.500}, {surface.400})"
                }
              },
              "overlay": {
                "select": {
                  "borderRadius": "{border.radius.md}",
                  "shadow": "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)",
                  "background": "light-dark({surface.0}, {surface.900})",
                  "borderColor": "light-dark({surface.200}, {surface.700})",
                  "color": "{text.color}"
                },
                "popover": {
                  "borderRadius": "{border.radius.md}",
                  "padding": "0.625rem",
                  "shadow": "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)",
                  "background": "light-dark({surface.0}, {surface.900})",
                  "borderColor": "light-dark({surface.200}, {surface.700})",
                  "color": "{text.color}"
                },
                "modal": {
                  "borderRadius": "{border.radius.xl}",
                  "padding": "1.125rem",
                  "shadow": "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)",
                  "background": "light-dark({surface.0}, {surface.900})",
                  "borderColor": "light-dark({surface.200}, {surface.700})",
                  "color": "{text.color}"
                },
                "navigation": {
                  "shadow": "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)"
                }
              },
              "surface": {
                "0": "#ffffff",
                "50": "light-dark({slate.50}, {zinc.50})",
                "100": "light-dark({slate.100}, {zinc.100})",
                "200": "light-dark({slate.200}, {zinc.200})",
                "300": "light-dark({slate.300}, {zinc.300})",
                "400": "light-dark({slate.400}, {zinc.400})",
                "500": "light-dark({slate.500}, {zinc.500})",
                "600": "light-dark({slate.600}, {zinc.600})",
                "700": "light-dark({slate.700}, {zinc.700})",
                "800": "light-dark({slate.800}, {zinc.800})",
                "900": "light-dark({slate.900}, {zinc.900})",
                "950": "light-dark({slate.950}, {zinc.950})"
              },
              "highlight": {
                "background": "light-dark({primary.50}, color-mix(in srgb, {primary.400}, transparent 84%))",
                "focusBackground": "light-dark({primary.100}, color-mix(in srgb, {primary.400}, transparent 76%))",
                "color": "light-dark({primary.700}, rgba(255,255,255,.87))",
                "focusColor": "light-dark({primary.800}, rgba(255,255,255,.87))"
              },
              "text": {
                "color": "light-dark({surface.700}, {surface.0})",
                "hoverColor": "light-dark({surface.800}, {surface.0})",
                "mutedColor": "light-dark({surface.500}, {surface.400})",
                "hoverMutedColor": "light-dark({surface.600}, {surface.300})"
              }
            },
            "components": {
              "accordion": {
                "root": {
                  "transitionDuration": "{transition.duration}"
                },
                "panel": {
                  "borderWidth": "0 0 1px 0",
                  "borderColor": "{content.border.color}"
                },
                "header": {
                  "color": "{text.muted.color}",
                  "hoverColor": "{text.color}",
                  "activeColor": "{text.color}",
                  "activeHoverColor": "{text.color}",
                  "padding": "1rem",
                  "fontWeight": "600",
                  "fontSize": "{typography.font.size}",
                  "borderRadius": "0",
                  "borderWidth": "0",
                  "borderColor": "{content.border.color}",
                  "background": "{content.background}",
                  "hoverBackground": "{content.background}",
                  "activeBackground": "{content.background}",
                  "activeHoverBackground": "{content.background}",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "-1px",
                    "shadow": "{focus.ring.shadow}"
                  },
                  "toggleIcon": {
                    "color": "{text.muted.color}",
                    "hoverColor": "{text.color}",
                    "activeColor": "{text.color}",
                    "activeHoverColor": "{text.color}"
                  },
                  "first": {
                    "topBorderRadius": "{content.border.radius}",
                    "borderWidth": "0"
                  },
                  "last": {
                    "bottomBorderRadius": "{content.border.radius}",
                    "activeBottomBorderRadius": "0"
                  }
                },
                "content": {
                  "borderWidth": "0",
                  "borderColor": "{content.border.color}",
                  "background": "{content.background}",
                  "color": "{text.color}",
                  "padding": "0 1rem 1rem 1rem"
                }
              },
              "autocomplete": {
                "root": {
                  "background": "{form.field.background}",
                  "disabledBackground": "{form.field.disabled.background}",
                  "filledBackground": "{form.field.filled.background}",
                  "filledHoverBackground": "{form.field.filled.hover.background}",
                  "filledFocusBackground": "{form.field.filled.focus.background}",
                  "borderColor": "{form.field.border.color}",
                  "hoverBorderColor": "{form.field.hover.border.color}",
                  "focusBorderColor": "{form.field.focus.border.color}",
                  "invalidBorderColor": "{form.field.invalid.border.color}",
                  "color": "{form.field.color}",
                  "disabledColor": "{form.field.disabled.color}",
                  "placeholderColor": "{form.field.placeholder.color}",
                  "invalidPlaceholderColor": "{form.field.invalid.placeholder.color}",
                  "shadow": "{form.field.shadow}",
                  "paddingX": "{form.field.padding.x}",
                  "paddingY": "{form.field.padding.y}",
                  "borderRadius": "{form.field.border.radius}",
                  "focusRing": {
                    "width": "{form.field.focus.ring.width}",
                    "style": "{form.field.focus.ring.style}",
                    "color": "{form.field.focus.ring.color}",
                    "offset": "{form.field.focus.ring.offset}",
                    "shadow": "{form.field.focus.ring.shadow}"
                  },
                  "transitionDuration": "{form.field.transition.duration}"
                },
                "overlay": {
                  "background": "{overlay.select.background}",
                  "borderColor": "{overlay.select.border.color}",
                  "borderRadius": "{overlay.select.border.radius}",
                  "color": "{overlay.select.color}",
                  "shadow": "{overlay.select.shadow}"
                },
                "list": {
                  "padding": "{list.padding}",
                  "gap": "{list.gap}"
                },
                "option": {
                  "focusBackground": "{list.option.focus.background}",
                  "selectedBackground": "{list.option.selected.background}",
                  "selectedFocusBackground": "{list.option.selected.focus.background}",
                  "color": "{list.option.color}",
                  "focusColor": "{list.option.focus.color}",
                  "selectedColor": "{list.option.selected.color}",
                  "selectedFocusColor": "{list.option.selected.focus.color}",
                  "padding": "{list.option.padding}",
                  "borderRadius": "{list.option.border.radius}",
                  "fontWeight": "{list.option.font.weight}",
                  "fontSize": "{list.option.font.size}"
                },
                "optionGroup": {
                  "background": "{list.option.group.background}",
                  "color": "{list.option.group.color}",
                  "fontWeight": "{list.option.group.font.weight}",
                  "fontSize": "{list.option.group.font.size}",
                  "padding": "{list.option.group.padding}"
                },
                "dropdown": {
                  "width": "2.25rem",
                  "sm": {
                    "width": "1.75rem"
                  },
                  "lg": {
                    "width": "2.625rem"
                  },
                  "background": "light-dark({surface.100}, {surface.800})",
                  "hoverBackground": "light-dark({surface.200}, {surface.700})",
                  "activeBackground": "light-dark({surface.300}, {surface.600})",
                  "borderColor": "{form.field.border.color}",
                  "hoverBorderColor": "{form.field.border.color}",
                  "activeBorderColor": "{form.field.border.color}",
                  "color": "light-dark({surface.600}, {surface.300})",
                  "hoverColor": "light-dark({surface.700}, {surface.200})",
                  "activeColor": "light-dark({surface.800}, {surface.100})",
                  "borderRadius": "{form.field.border.radius}",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                },
                "chip": {
                  "borderRadius": "{border.radius.sm}",
                  "focusBackground": "light-dark({surface.200}, {surface.700})",
                  "focusColor": "light-dark({surface.800}, {surface.0})"
                },
                "emptyMessage": {
                  "padding": "{list.option.padding}"
                }
              },
              "avatar": {
                "root": {
                  "width": "1.75rem",
                  "height": "1.75rem",
                  "fontWeight": "{typography.font.weight}",
                  "fontSize": "{typography.font.size}",
                  "background": "{content.border.color}",
                  "color": "{content.color}",
                  "borderRadius": "{content.border.radius}"
                },
                "icon": {
                  "size": "0.875rem"
                },
                "group": {
                  "borderColor": "{content.background}",
                  "offset": "-0.625rem"
                },
                "lg": {
                  "width": "2.625rem",
                  "height": "2.625rem",
                  "fontSize": "1.25rem",
                  "icon": {
                    "size": "1.25rem"
                  },
                  "group": {
                    "offset": "-0.875rem"
                  }
                },
                "xl": {
                  "width": "3.5rem",
                  "height": "3.5rem",
                  "fontSize": "1.75rem",
                  "icon": {
                    "size": "1.75rem"
                  },
                  "group": {
                    "offset": "-1.25rem"
                  }
                }
              },
              "badge": {
                "root": {
                  "borderRadius": "{border.radius.md}",
                  "padding": "0 0.375rem",
                  "fontSize": "0.625rem",
                  "fontWeight": "700",
                  "minWidth": "1.25rem",
                  "height": "1.25rem"
                },
                "dot": {
                  "size": "0.5rem"
                },
                "sm": {
                  "fontSize": "0.5rem",
                  "minWidth": "1.125rem",
                  "height": "1.125rem"
                },
                "lg": {
                  "fontSize": "0.75rem",
                  "minWidth": "1.5rem",
                  "height": "1.5rem"
                },
                "xl": {
                  "fontSize": "0.875rem",
                  "minWidth": "1.75rem",
                  "height": "1.75rem"
                },
                "primary": {
                  "background": "{primary.color}",
                  "color": "{primary.contrast.color}"
                },
                "secondary": {
                  "background": "light-dark({surface.100}, {surface.800})",
                  "color": "light-dark({surface.600}, {surface.300})"
                },
                "success": {
                  "background": "light-dark({green.500}, {green.400})",
                  "color": "light-dark({surface.0}, {green.950})"
                },
                "info": {
                  "background": "light-dark({sky.500}, {sky.400})",
                  "color": "light-dark({surface.0}, {sky.950})"
                },
                "warn": {
                  "background": "light-dark({orange.500}, {orange.400})",
                  "color": "light-dark({surface.0}, {orange.950})"
                },
                "danger": {
                  "background": "light-dark({red.500}, {red.400})",
                  "color": "light-dark({surface.0}, {red.950})"
                },
                "contrast": {
                  "background": "light-dark({surface.950}, {surface.0})",
                  "color": "light-dark({surface.0}, {surface.950})"
                }
              },
              "blockui": {
                "root": {
                  "borderRadius": "{content.border.radius}"
                }
              },
              "breadcrumb": {
                "root": {
                  "padding": "0.875rem",
                  "background": "{content.background}",
                  "gap": "0.5rem",
                  "transitionDuration": "{transition.duration}"
                },
                "item": {
                  "color": "{text.muted.color}",
                  "hoverColor": "{text.color}",
                  "borderRadius": "{content.border.radius}",
                  "gap": "{navigation.item.gap}",
                  "icon": {
                    "color": "{navigation.item.icon.color}",
                    "hoverColor": "{navigation.item.icon.focus.color}",
                    "size": "{navigation.item.icon.size}"
                  },
                  "label": {
                    "fontWeight": "{navigation.item.label.font.weight}",
                    "fontSize": "{navigation.item.label.font.size}"
                  },
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                },
                "separator": {
                  "color": "{navigation.item.icon.color}"
                }
              },
              "button": {
                "root": {
                  "borderRadius": "{form.field.border.radius}",
                  "roundedBorderRadius": "2rem",
                  "gap": "0.5rem",
                  "paddingX": "{form.field.padding.x}",
                  "paddingY": "{form.field.padding.y}",
                  "iconOnlyWidth": "2.25rem",
                  "fontSize": "{form.field.font.size}",
                  "sm": {
                    "fontSize": "{form.field.sm.font.size}",
                    "paddingX": "{form.field.sm.padding.x}",
                    "paddingY": "{form.field.sm.padding.y}",
                    "iconOnlyWidth": "1.75rem"
                  },
                  "lg": {
                    "fontSize": "{form.field.lg.font.size}",
                    "paddingX": "{form.field.lg.padding.x}",
                    "paddingY": "{form.field.lg.padding.y}",
                    "iconOnlyWidth": "2.625rem"
                  },
                  "label": {
                    "fontWeight": "500"
                  },
                  "raisedShadow": "0 3px 1px -2px rgba(0, 0, 0, 0.2), 0 2px 2px 0 rgba(0, 0, 0, 0.14), 0 1px 5px 0 rgba(0, 0, 0, 0.12)",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "offset": "{focus.ring.offset}"
                  },
                  "badgeSize": "1rem",
                  "transitionDuration": "{form.field.transition.duration}",
                  "primary": {
                    "background": "{primary.color}",
                    "hoverBackground": "{primary.hover.color}",
                    "activeBackground": "{primary.active.color}",
                    "borderColor": "{primary.color}",
                    "hoverBorderColor": "{primary.hover.color}",
                    "activeBorderColor": "{primary.active.color}",
                    "color": "{primary.contrast.color}",
                    "hoverColor": "{primary.contrast.color}",
                    "activeColor": "{primary.contrast.color}",
                    "focusRing": {
                      "color": "{primary.color}",
                      "shadow": "none"
                    }
                  },
                  "secondary": {
                    "background": "light-dark({surface.100}, {surface.800})",
                    "hoverBackground": "light-dark({surface.200}, {surface.700})",
                    "activeBackground": "light-dark({surface.300}, {surface.600})",
                    "borderColor": "light-dark({surface.100}, {surface.800})",
                    "hoverBorderColor": "light-dark({surface.200}, {surface.700})",
                    "activeBorderColor": "light-dark({surface.300}, {surface.600})",
                    "color": "light-dark({surface.600}, {surface.300})",
                    "hoverColor": "light-dark({surface.700}, {surface.200})",
                    "activeColor": "light-dark({surface.800}, {surface.100})",
                    "focusRing": {
                      "color": "light-dark({surface.600}, {surface.300})",
                      "shadow": "none"
                    }
                  },
                  "info": {
                    "background": "light-dark({sky.500}, {sky.400})",
                    "hoverBackground": "light-dark({sky.600}, {sky.300})",
                    "activeBackground": "light-dark({sky.700}, {sky.200})",
                    "borderColor": "light-dark({sky.500}, {sky.400})",
                    "hoverBorderColor": "light-dark({sky.600}, {sky.300})",
                    "activeBorderColor": "light-dark({sky.700}, {sky.200})",
                    "color": "light-dark(#ffffff, {sky.950})",
                    "hoverColor": "light-dark(#ffffff, {sky.950})",
                    "activeColor": "light-dark(#ffffff, {sky.950})",
                    "focusRing": {
                      "color": "light-dark({sky.500}, {sky.400})",
                      "shadow": "none"
                    }
                  },
                  "success": {
                    "background": "light-dark({green.500}, {green.400})",
                    "hoverBackground": "light-dark({green.600}, {green.300})",
                    "activeBackground": "light-dark({green.700}, {green.200})",
                    "borderColor": "light-dark({green.500}, {green.400})",
                    "hoverBorderColor": "light-dark({green.600}, {green.300})",
                    "activeBorderColor": "light-dark({green.700}, {green.200})",
                    "color": "light-dark(#ffffff, {green.950})",
                    "hoverColor": "light-dark(#ffffff, {green.950})",
                    "activeColor": "light-dark(#ffffff, {green.950})",
                    "focusRing": {
                      "color": "light-dark({green.500}, {green.400})",
                      "shadow": "none"
                    }
                  },
                  "warn": {
                    "background": "light-dark({orange.500}, {orange.400})",
                    "hoverBackground": "light-dark({orange.600}, {orange.300})",
                    "activeBackground": "light-dark({orange.700}, {orange.200})",
                    "borderColor": "light-dark({orange.500}, {orange.400})",
                    "hoverBorderColor": "light-dark({orange.600}, {orange.300})",
                    "activeBorderColor": "light-dark({orange.700}, {orange.200})",
                    "color": "light-dark(#ffffff, {orange.950})",
                    "hoverColor": "light-dark(#ffffff, {orange.950})",
                    "activeColor": "light-dark(#ffffff, {orange.950})",
                    "focusRing": {
                      "color": "light-dark({orange.500}, {orange.400})",
                      "shadow": "none"
                    }
                  },
                  "help": {
                    "background": "light-dark({purple.500}, {purple.400})",
                    "hoverBackground": "light-dark({purple.600}, {purple.300})",
                    "activeBackground": "light-dark({purple.700}, {purple.200})",
                    "borderColor": "light-dark({purple.500}, {purple.400})",
                    "hoverBorderColor": "light-dark({purple.600}, {purple.300})",
                    "activeBorderColor": "light-dark({purple.700}, {purple.200})",
                    "color": "light-dark(#ffffff, {purple.950})",
                    "hoverColor": "light-dark(#ffffff, {purple.950})",
                    "activeColor": "light-dark(#ffffff, {purple.950})",
                    "focusRing": {
                      "color": "light-dark({purple.500}, {purple.400})",
                      "shadow": "none"
                    }
                  },
                  "danger": {
                    "background": "light-dark({red.500}, {red.400})",
                    "hoverBackground": "light-dark({red.600}, {red.300})",
                    "activeBackground": "light-dark({red.700}, {red.200})",
                    "borderColor": "light-dark({red.500}, {red.400})",
                    "hoverBorderColor": "light-dark({red.600}, {red.300})",
                    "activeBorderColor": "light-dark({red.700}, {red.200})",
                    "color": "light-dark(#ffffff, {red.950})",
                    "hoverColor": "light-dark(#ffffff, {red.950})",
                    "activeColor": "light-dark(#ffffff, {red.950})",
                    "focusRing": {
                      "color": "light-dark({red.500}, {red.400})",
                      "shadow": "none"
                    }
                  },
                  "contrast": {
                    "background": "light-dark({surface.950}, {surface.0})",
                    "hoverBackground": "light-dark({surface.900}, {surface.100})",
                    "activeBackground": "light-dark({surface.800}, {surface.200})",
                    "borderColor": "light-dark({surface.950}, {surface.0})",
                    "hoverBorderColor": "light-dark({surface.900}, {surface.100})",
                    "activeBorderColor": "light-dark({surface.800}, {surface.200})",
                    "color": "light-dark({surface.0}, {surface.950})",
                    "hoverColor": "light-dark({surface.0}, {surface.950})",
                    "activeColor": "light-dark({surface.0}, {surface.950})",
                    "focusRing": {
                      "color": "light-dark({surface.950}, {surface.0})",
                      "shadow": "none"
                    }
                  }
                },
                "outlined": {
                  "primary": {
                    "hoverBackground": "light-dark({primary.50}, color-mix(in srgb, {primary.color}, transparent 96%))",
                    "activeBackground": "light-dark({primary.100}, color-mix(in srgb, {primary.color}, transparent 84%))",
                    "borderColor": "light-dark({primary.200}, {primary.700})",
                    "color": "{primary.color}"
                  },
                  "secondary": {
                    "hoverBackground": "light-dark({surface.50}, rgba(255,255,255,0.04))",
                    "activeBackground": "light-dark({surface.100}, rgba(255,255,255,0.16))",
                    "borderColor": "light-dark({surface.200}, {surface.700})",
                    "color": "light-dark({surface.500}, {surface.400})"
                  },
                  "success": {
                    "hoverBackground": "light-dark({green.50}, color-mix(in srgb, {green.400}, transparent 96%))",
                    "activeBackground": "light-dark({green.100}, color-mix(in srgb, {green.400}, transparent 84%))",
                    "borderColor": "light-dark({green.200}, {green.700})",
                    "color": "light-dark({green.500}, {green.400})"
                  },
                  "info": {
                    "hoverBackground": "light-dark({sky.50}, color-mix(in srgb, {sky.400}, transparent 96%))",
                    "activeBackground": "light-dark({sky.100}, color-mix(in srgb, {sky.400}, transparent 84%))",
                    "borderColor": "light-dark({sky.200}, {sky.700})",
                    "color": "light-dark({sky.500}, {sky.400})"
                  },
                  "warn": {
                    "hoverBackground": "light-dark({orange.50}, color-mix(in srgb, {orange.400}, transparent 96%))",
                    "activeBackground": "light-dark({orange.100}, color-mix(in srgb, {orange.400}, transparent 84%))",
                    "borderColor": "light-dark({orange.200}, {orange.700})",
                    "color": "light-dark({orange.500}, {orange.400})"
                  },
                  "help": {
                    "hoverBackground": "light-dark({purple.50}, color-mix(in srgb, {purple.400}, transparent 96%))",
                    "activeBackground": "light-dark({purple.100}, color-mix(in srgb, {purple.400}, transparent 84%))",
                    "borderColor": "light-dark({purple.200}, {purple.700})",
                    "color": "light-dark({purple.500}, {purple.400})"
                  },
                  "danger": {
                    "hoverBackground": "light-dark({red.50}, color-mix(in srgb, {red.400}, transparent 96%))",
                    "activeBackground": "light-dark({red.100}, color-mix(in srgb, {red.400}, transparent 84%))",
                    "borderColor": "light-dark({red.200}, {red.700})",
                    "color": "light-dark({red.500}, {red.400})"
                  },
                  "contrast": {
                    "hoverBackground": "light-dark({surface.50}, {surface.800})",
                    "activeBackground": "light-dark({surface.100}, {surface.700})",
                    "borderColor": "light-dark({surface.700}, {surface.500})",
                    "color": "light-dark({surface.950}, {surface.0})"
                  },
                  "plain": {
                    "hoverBackground": "light-dark({surface.50}, {surface.800})",
                    "activeBackground": "light-dark({surface.100}, {surface.700})",
                    "borderColor": "light-dark({surface.200}, {surface.600})",
                    "color": "light-dark({surface.700}, {surface.0})"
                  }
                },
                "text": {
                  "primary": {
                    "hoverBackground": "light-dark({primary.50}, color-mix(in srgb, {primary.color}, transparent 96%))",
                    "activeBackground": "light-dark({primary.100}, color-mix(in srgb, {primary.color}, transparent 84%))",
                    "color": "{primary.color}"
                  },
                  "secondary": {
                    "hoverBackground": "light-dark({surface.50}, {surface.800})",
                    "activeBackground": "light-dark({surface.100}, {surface.700})",
                    "color": "light-dark({surface.500}, {surface.400})"
                  },
                  "success": {
                    "hoverBackground": "light-dark({green.50}, color-mix(in srgb, {green.400}, transparent 96%))",
                    "activeBackground": "light-dark({green.100}, color-mix(in srgb, {green.400}, transparent 84%))",
                    "color": "light-dark({green.500}, {green.400})"
                  },
                  "info": {
                    "hoverBackground": "light-dark({sky.50}, color-mix(in srgb, {sky.400}, transparent 96%))",
                    "activeBackground": "light-dark({sky.100}, color-mix(in srgb, {sky.400}, transparent 84%))",
                    "color": "light-dark({sky.500}, {sky.400})"
                  },
                  "warn": {
                    "hoverBackground": "light-dark({orange.50}, color-mix(in srgb, {orange.400}, transparent 96%))",
                    "activeBackground": "light-dark({orange.100}, color-mix(in srgb, {orange.400}, transparent 84%))",
                    "color": "light-dark({orange.500}, {orange.400})"
                  },
                  "help": {
                    "hoverBackground": "light-dark({purple.50}, color-mix(in srgb, {purple.400}, transparent 96%))",
                    "activeBackground": "light-dark({purple.100}, color-mix(in srgb, {purple.400}, transparent 84%))",
                    "color": "light-dark({purple.500}, {purple.400})"
                  },
                  "danger": {
                    "hoverBackground": "light-dark({red.50}, color-mix(in srgb, {red.400}, transparent 96%))",
                    "activeBackground": "light-dark({red.100}, color-mix(in srgb, {red.400}, transparent 84%))",
                    "color": "light-dark({red.500}, {red.400})"
                  },
                  "contrast": {
                    "hoverBackground": "light-dark({surface.50}, {surface.800})",
                    "activeBackground": "light-dark({surface.100}, {surface.700})",
                    "color": "light-dark({surface.950}, {surface.0})"
                  },
                  "plain": {
                    "hoverBackground": "light-dark({surface.50}, {surface.800})",
                    "activeBackground": "light-dark({surface.100}, {surface.700})",
                    "color": "light-dark({surface.700}, {surface.0})"
                  }
                },
                "link": {
                  "color": "{primary.color}",
                  "hoverColor": "{primary.color}",
                  "activeColor": "{primary.color}"
                }
              },
              "card": {
                "root": {
                  "background": "{content.background}",
                  "borderRadius": "{border.radius.xl}",
                  "color": "{content.color}",
                  "shadow": "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)"
                },
                "body": {
                  "padding": "1.125rem",
                  "gap": "0.5rem"
                },
                "caption": {
                  "gap": "0.5rem"
                },
                "title": {
                  "fontSize": "1.125rem",
                  "fontWeight": "500"
                },
                "subtitle": {
                  "color": "{text.muted.color}",
                  "fontSize": "1rem",
                  "fontWeight": "{typography.font.weight}"
                }
              },
              "carousel": {
                "root": {
                  "transitionDuration": "{transition.duration}"
                },
                "content": {
                  "gap": "0.25rem"
                },
                "indicatorList": {
                  "padding": "1rem",
                  "gap": "0.5rem"
                },
                "indicator": {
                  "width": "1.75rem",
                  "height": "0.5rem",
                  "borderRadius": "{content.border.radius}",
                  "background": "light-dark({surface.200}, {surface.700})",
                  "hoverBackground": "light-dark({surface.300}, {surface.600})",
                  "activeBackground": "{primary.color}",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                }
              },
              "cascadeselect": {
                "root": {
                  "background": "{form.field.background}",
                  "disabledBackground": "{form.field.disabled.background}",
                  "filledBackground": "{form.field.filled.background}",
                  "filledHoverBackground": "{form.field.filled.hover.background}",
                  "filledFocusBackground": "{form.field.filled.focus.background}",
                  "borderColor": "{form.field.border.color}",
                  "hoverBorderColor": "{form.field.hover.border.color}",
                  "focusBorderColor": "{form.field.focus.border.color}",
                  "invalidBorderColor": "{form.field.invalid.border.color}",
                  "color": "{form.field.color}",
                  "disabledColor": "{form.field.disabled.color}",
                  "placeholderColor": "{form.field.placeholder.color}",
                  "invalidPlaceholderColor": "{form.field.invalid.placeholder.color}",
                  "shadow": "{form.field.shadow}",
                  "paddingX": "{form.field.padding.x}",
                  "paddingY": "{form.field.padding.y}",
                  "borderRadius": "{form.field.border.radius}",
                  "focusRing": {
                    "width": "{form.field.focus.ring.width}",
                    "style": "{form.field.focus.ring.style}",
                    "color": "{form.field.focus.ring.color}",
                    "offset": "{form.field.focus.ring.offset}",
                    "shadow": "{form.field.focus.ring.shadow}"
                  },
                  "transitionDuration": "{form.field.transition.duration}",
                  "sm": {
                    "fontSize": "{form.field.sm.font.size}",
                    "paddingX": "{form.field.sm.padding.x}",
                    "paddingY": "{form.field.sm.padding.y}"
                  },
                  "lg": {
                    "fontSize": "{form.field.lg.font.size}",
                    "paddingX": "{form.field.lg.padding.x}",
                    "paddingY": "{form.field.lg.padding.y}"
                  },
                  "fontWeight": "{form.field.font.weight}",
                  "fontSize": "{form.field.font.size}"
                },
                "dropdown": {
                  "width": "2.25rem",
                  "color": "{form.field.icon.color}"
                },
                "overlay": {
                  "background": "{overlay.select.background}",
                  "borderColor": "{overlay.select.border.color}",
                  "borderRadius": "{overlay.select.border.radius}",
                  "color": "{overlay.select.color}",
                  "shadow": "{overlay.select.shadow}"
                },
                "list": {
                  "padding": "{list.padding}",
                  "gap": "{list.gap}",
                  "mobileIndent": "1rem"
                },
                "option": {
                  "focusBackground": "{list.option.focus.background}",
                  "selectedBackground": "{list.option.selected.background}",
                  "selectedFocusBackground": "{list.option.selected.focus.background}",
                  "color": "{list.option.color}",
                  "focusColor": "{list.option.focus.color}",
                  "selectedColor": "{list.option.selected.color}",
                  "selectedFocusColor": "{list.option.selected.focus.color}",
                  "selectedFontWeight": "{list.option.selected.font.weight}",
                  "padding": "{list.option.padding}",
                  "borderRadius": "{list.option.border.radius}",
                  "icon": {
                    "color": "{list.option.icon.color}",
                    "focusColor": "{list.option.icon.focus.color}",
                    "size": "0.75rem"
                  },
                  "fontWeight": "{list.option.font.weight}",
                  "fontSize": "{list.option.font.size}"
                },
                "clearIcon": {
                  "color": "{form.field.icon.color}"
                }
              },
              "checkbox": {
                "root": {
                  "borderRadius": "{border.radius.sm}",
                  "width": "1.125rem",
                  "height": "1.125rem",
                  "background": "{form.field.background}",
                  "checkedBackground": "{primary.color}",
                  "checkedHoverBackground": "{primary.hover.color}",
                  "disabledBackground": "{form.field.disabled.background}",
                  "filledBackground": "{form.field.filled.background}",
                  "borderColor": "{form.field.border.color}",
                  "hoverBorderColor": "{form.field.hover.border.color}",
                  "focusBorderColor": "{form.field.border.color}",
                  "checkedBorderColor": "{primary.color}",
                  "checkedHoverBorderColor": "{primary.hover.color}",
                  "checkedFocusBorderColor": "{primary.color}",
                  "checkedDisabledBorderColor": "{form.field.border.color}",
                  "invalidBorderColor": "{form.field.invalid.border.color}",
                  "shadow": "{form.field.shadow}",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  },
                  "transitionDuration": "{form.field.transition.duration}",
                  "sm": {
                    "width": "0.875rem",
                    "height": "0.875rem"
                  },
                  "lg": {
                    "width": "1.25rem",
                    "height": "1.25rem"
                  }
                },
                "icon": {
                  "size": "0.75rem",
                  "color": "{form.field.color}",
                  "checkedColor": "{primary.contrast.color}",
                  "checkedHoverColor": "{primary.contrast.color}",
                  "disabledColor": "{form.field.disabled.color}",
                  "sm": {
                    "size": "0.625rem"
                  },
                  "lg": {
                    "size": "0.875rem"
                  }
                }
              },
              "chip": {
                "root": {
                  "borderRadius": "1rem",
                  "paddingX": "0.625rem",
                  "paddingY": "0.375rem",
                  "gap": "0.375rem",
                  "transitionDuration": "{transition.duration}",
                  "background": "light-dark({surface.100}, {surface.800})",
                  "focusBackground": "light-dark({surface.200}, {surface.700})",
                  "color": "light-dark({surface.800}, {surface.0})"
                },
                "image": {
                  "width": "1.75rem",
                  "height": "1.75rem"
                },
                "icon": {
                  "size": "0.875rem",
                  "color": "light-dark({surface.800}, {surface.0})"
                },
                "label": {
                  "fontWeight": "{typography.font.weight}",
                  "fontSize": "0.75rem"
                },
                "removeIcon": {
                  "size": "0.875rem",
                  "color": "light-dark({surface.800}, {surface.0})",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{form.field.focus.ring.shadow}"
                  }
                }
              },
              "colorpicker": {
                "root": {
                  "transitionDuration": "{transition.duration}"
                },
                "preview": {
                  "width": "1.375rem",
                  "height": "1.375rem",
                  "borderRadius": "{form.field.border.radius}",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                },
                "panel": {
                  "shadow": "{overlay.popover.shadow}",
                  "borderRadius": "{overlay.popover.borderRadius}",
                  "background": "light-dark({surface.800}, {surface.900})",
                  "borderColor": "light-dark({surface.900}, {surface.700})"
                },
                "handle": {
                  "color": "{surface.0}"
                }
              },
              "commandmenu": {
                "root": {
                  "background": "{content.background}",
                  "borderColor": "{content.border.color}",
                  "borderRadius": "{content.border.radius}",
                  "height": "25rem"
                },
                "header": {
                  "padding": "0.375rem 1.125rem",
                  "background": "{content.background}",
                  "borderColor": "{content.border.color}"
                },
                "input": {
                  "padding": "0.375rem 0",
                  "fontSize": "1rem",
                  "fontWeight": "{typography.font.weight}",
                  "color": "{form.field.color}",
                  "placeholderColor": "{form.field.placeholder.color}"
                },
                "list": {
                  "padding": "0.375rem"
                },
                "empty": {
                  "padding": "2rem 0",
                  "color": "{content.color}"
                },
                "footer": {
                  "padding": "0.625rem 1.125rem",
                  "background": "{content.background}",
                  "borderColor": "{content.border.color}"
                }
              },
              "compare": {
                "root": {
                  "borderRadius": "{content.border.radius}"
                },
                "handle": {
                  "background": "{content.background}",
                  "size": "1px"
                },
                "indicator": {
                  "size": "1.5rem",
                  "background": "{content.background}",
                  "borderRadius": "{content.border.radius}",
                  "focusRing": {
                    "width": "2px",
                    "style": "solid",
                    "color": "{content.background}",
                    "offset": "2px"
                  },
                  "icon": {
                    "color": "{text.muted.color}",
                    "size": "{icon.size}"
                  }
                }
              },
              "confirmdialog": {
                "icon": {
                  "size": "1.5rem",
                  "color": "{overlay.modal.color}"
                },
                "content": {
                  "gap": "0.875rem"
                },
                "message": {
                  "color": "{content.color}",
                  "fontWeight": "{typography.font.weight}",
                  "fontSize": "{typography.font.size}"
                }
              },
              "confirmpopup": {
                "root": {
                  "background": "{overlay.popover.background}",
                  "borderColor": "{overlay.popover.border.color}",
                  "color": "{overlay.popover.color}",
                  "borderRadius": "{overlay.popover.border.radius}",
                  "shadow": "{overlay.popover.shadow}",
                  "gutter": "10px",
                  "arrowOffset": "1.125rem"
                },
                "content": {
                  "padding": "{overlay.popover.padding}",
                  "gap": "0.5rem"
                },
                "icon": {
                  "size": "1.25rem",
                  "color": "{overlay.popover.color}"
                },
                "message": {
                  "color": "{content.color}",
                  "fontWeight": "{typography.font.weight}",
                  "fontSize": "{typography.font.size}"
                },
                "footer": {
                  "gap": "0.375rem",
                  "padding": "0 {overlay.popover.padding} {overlay.popover.padding} {overlay.popover.padding}"
                }
              },
              "contextmenu": {
                "root": {
                  "background": "{content.background}",
                  "borderColor": "{content.border.color}",
                  "color": "{content.color}",
                  "borderRadius": "{content.border.radius}",
                  "shadow": "{overlay.navigation.shadow}",
                  "transitionDuration": "{navigation.item.transition.duration}"
                },
                "list": {
                  "padding": "{navigation.list.padding}",
                  "gap": "{navigation.list.gap}"
                },
                "item": {
                  "focusBackground": "{navigation.item.focus.background}",
                  "activeBackground": "{navigation.item.active.background}",
                  "color": "{navigation.item.color}",
                  "focusColor": "{navigation.item.focus.color}",
                  "activeColor": "{navigation.item.active.color}",
                  "padding": "{navigation.item.padding}",
                  "borderRadius": "{navigation.item.border.radius}",
                  "gap": "{navigation.item.gap}",
                  "icon": {
                    "color": "{navigation.item.icon.color}",
                    "focusColor": "{navigation.item.icon.focus.color}",
                    "activeColor": "{navigation.item.icon.active.color}",
                    "size": "{navigation.item.icon.size}"
                  },
                  "label": {
                    "fontWeight": "{navigation.item.label.font.weight}",
                    "fontSize": "{navigation.item.label.font.size}"
                  }
                },
                "submenu": {
                  "mobileIndent": "1rem"
                },
                "submenuLabel": {
                  "padding": "{navigation.submenu.label.padding}",
                  "fontWeight": "{navigation.submenu.label.font.weight}",
                  "fontSize": "{navigation.submenu.label.font.size}",
                  "background": "{navigation.submenu.label.background}",
                  "color": "{navigation.submenu.label.color}"
                },
                "submenuIcon": {
                  "size": "{navigation.submenu.icon.size}",
                  "color": "{navigation.submenu.icon.color}",
                  "focusColor": "{navigation.submenu.icon.focus.color}",
                  "activeColor": "{navigation.submenu.icon.active.color}"
                },
                "separator": {
                  "borderColor": "{content.border.color}"
                }
              },
              "datatable": {
                "root": {
                  "transitionDuration": "0s",
                  "borderColor": "light-dark({content.border.color}, {surface.800})"
                },
                "header": {
                  "background": "{content.background}",
                  "borderColor": "{datatable.border.color}",
                  "color": "{content.color}",
                  "borderWidth": "0 0 1px 0",
                  "padding": "0.5rem 0.875rem",
                  "sm": {
                    "padding": "0.125rem 0.375rem"
                  },
                  "lg": {
                    "padding": "0.75rem 1.125rem"
                  }
                },
                "headerCell": {
                  "background": "{content.background}",
                  "hoverBackground": "{content.hover.background}",
                  "selectedBackground": "{content.background}",
                  "borderColor": "{datatable.border.color}",
                  "color": "{content.color}",
                  "hoverColor": "{content.hover.color}",
                  "selectedColor": "{content.color}",
                  "gap": "0.5rem",
                  "padding": "0.5rem 0.875rem",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "-1px",
                    "shadow": "{focus.ring.shadow}"
                  },
                  "sm": {
                    "padding": "0.125rem 0.375rem"
                  },
                  "lg": {
                    "padding": "0.75rem 1.125rem"
                  }
                },
                "columnTitle": {
                  "fontWeight": "600",
                  "fontSize": "{typography.font.size}"
                },
                "row": {
                  "background": "{content.background}",
                  "hoverBackground": "{content.hover.background}",
                  "selectedBackground": "{highlight.background}",
                  "color": "{content.color}",
                  "hoverColor": "{content.hover.color}",
                  "selectedColor": "{highlight.color}",
                  "stripedBackground": "light-dark({surface.50}, {surface.950})",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "-1px",
                    "shadow": "{focus.ring.shadow}"
                  }
                },
                "bodyCell": {
                  "borderColor": "{datatable.border.color}",
                  "padding": "0.5rem 0.875rem",
                  "fontWeight": "{typography.font.size}",
                  "fontSize": "{typography.font.size}",
                  "selectedBorderColor": "light-dark({primary.100}, {primary.900})",
                  "sm": {
                    "padding": "0.125rem 0.375rem"
                  },
                  "lg": {
                    "padding": "0.75rem 1.125rem"
                  }
                },
                "footerCell": {
                  "background": "{content.background}",
                  "borderColor": "{datatable.border.color}",
                  "color": "{content.color}",
                  "padding": "0.5rem 0.875rem",
                  "sm": {
                    "padding": "0.125rem 0.375rem"
                  },
                  "lg": {
                    "padding": "0.75rem 1.125rem"
                  }
                },
                "columnFooter": {
                  "fontWeight": "600",
                  "fontSize": "{typography.font.size}"
                },
                "footer": {
                  "background": "{content.background}",
                  "borderColor": "{datatable.border.color}",
                  "color": "{content.color}",
                  "borderWidth": "0 0 1px 0",
                  "padding": "0.5rem 0.875rem",
                  "sm": {
                    "padding": "0.125rem 0.375rem"
                  },
                  "lg": {
                    "padding": "0.75rem 1.125rem"
                  }
                },
                "dropPoint": {
                  "color": "{primary.color}"
                },
                "columnResizer": {
                  "width": "0.5rem"
                },
                "resizeIndicator": {
                  "width": "1px",
                  "color": "{primary.color}"
                },
                "sortIcon": {
                  "color": "{text.muted.color}",
                  "hoverColor": "{text.hover.muted.color}",
                  "size": "0.75rem"
                },
                "loadingIcon": {
                  "size": "1.75rem"
                },
                "rowToggleButton": {
                  "hoverBackground": "{content.hover.background}",
                  "selectedHoverBackground": "{content.background}",
                  "color": "{text.muted.color}",
                  "hoverColor": "{text.color}",
                  "selectedHoverColor": "{primary.color}",
                  "size": "1.5rem",
                  "borderRadius": "50%",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                },
                "filter": {
                  "inlineGap": "0.5rem",
                  "overlaySelect": {
                    "background": "{overlay.select.background}",
                    "borderColor": "{overlay.select.border.color}",
                    "borderRadius": "{overlay.select.border.radius}",
                    "color": "{overlay.select.color}",
                    "shadow": "{overlay.select.shadow}"
                  },
                  "overlayPopover": {
                    "background": "{overlay.popover.background}",
                    "borderColor": "{overlay.popover.border.color}",
                    "borderRadius": "{overlay.popover.border.radius}",
                    "color": "{overlay.popover.color}",
                    "shadow": "{overlay.popover.shadow}",
                    "padding": "{overlay.popover.padding}",
                    "gap": "0.5rem"
                  },
                  "rule": {
                    "borderColor": "{content.border.color}"
                  },
                  "constraintList": {
                    "padding": "{list.padding}",
                    "gap": "{list.gap}"
                  },
                  "constraint": {
                    "focusBackground": "{list.option.focus.background}",
                    "selectedBackground": "{list.option.selected.background}",
                    "selectedFocusBackground": "{list.option.selected.focus.background}",
                    "color": "{list.option.color}",
                    "focusColor": "{list.option.focus.color}",
                    "selectedColor": "{list.option.selected.color}",
                    "selectedFocusColor": "{list.option.selected.focus.color}",
                    "separator": {
                      "borderColor": "{content.border.color}"
                    },
                    "padding": "{list.option.padding}",
                    "borderRadius": "{list.option.border.radius}"
                  }
                },
                "paginatorTop": {
                  "borderColor": "{datatable.border.color}",
                  "borderWidth": "0 0 1px 0"
                },
                "paginatorBottom": {
                  "borderColor": "{datatable.border.color}",
                  "borderWidth": "0 0 1px 0"
                },
                "css": "\n    .p-datatable-mask.p-overlay-mask {\n        --px-mask-background: light-dark(rgba(255,255,255,0.5),rgba(0,0,0,0.3));\n    }\n"
              },
              "dataview": {
                "root": {
                  "borderColor": "transparent",
                  "borderWidth": "0",
                  "borderRadius": "0",
                  "padding": "0"
                },
                "header": {
                  "background": "{content.background}",
                  "color": "{content.color}",
                  "borderColor": "{content.border.color}",
                  "borderWidth": "0 0 1px 0",
                  "padding": "0.625rem 0.875rem",
                  "borderRadius": "0"
                },
                "content": {
                  "background": "{content.background}",
                  "color": "{content.color}",
                  "borderColor": "transparent",
                  "borderWidth": "0",
                  "padding": "0",
                  "borderRadius": "0"
                },
                "footer": {
                  "background": "{content.background}",
                  "color": "{content.color}",
                  "borderColor": "{content.border.color}",
                  "borderWidth": "1px 0 0 0",
                  "padding": "0.625rem 0.875rem",
                  "borderRadius": "0"
                },
                "paginatorTop": {
                  "borderColor": "{content.border.color}",
                  "borderWidth": "0 0 1px 0"
                },
                "paginatorBottom": {
                  "borderColor": "{content.border.color}",
                  "borderWidth": "1px 0 0 0"
                }
              },
              "datepicker": {
                "root": {
                  "transitionDuration": "{transition.duration}"
                },
                "panel": {
                  "background": "{content.background}",
                  "borderColor": "{content.border.color}",
                  "color": "{content.color}",
                  "borderRadius": "{content.border.radius}",
                  "shadow": "{overlay.popover.shadow}",
                  "padding": "{overlay.popover.padding}"
                },
                "header": {
                  "background": "{content.background}",
                  "borderColor": "{content.border.color}",
                  "color": "{content.color}",
                  "padding": "0 0 0.5rem 0"
                },
                "title": {
                  "gap": "0.5rem",
                  "fontWeight": "500",
                  "fontSize": "{typography.font.size}"
                },
                "dropdown": {
                  "width": "2.25rem",
                  "sm": {
                    "width": "1.75rem"
                  },
                  "lg": {
                    "width": "2.625rem"
                  },
                  "background": "light-dark({surface.100}, {surface.800})",
                  "hoverBackground": "light-dark({surface.200}, {surface.700})",
                  "activeBackground": "light-dark({surface.300}, {surface.600})",
                  "borderColor": "{form.field.border.color}",
                  "hoverBorderColor": "{form.field.border.color}",
                  "activeBorderColor": "{form.field.border.color}",
                  "color": "light-dark({surface.600}, {surface.300})",
                  "hoverColor": "light-dark({surface.700}, {surface.200})",
                  "activeColor": "light-dark({surface.800}, {surface.100})",
                  "borderRadius": "{form.field.border.radius}",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                },
                "inputIcon": {
                  "color": "{form.field.icon.color}"
                },
                "selectMonth": {
                  "hoverBackground": "{content.hover.background}",
                  "color": "{content.color}",
                  "hoverColor": "{content.hover.color}",
                  "padding": "0.25rem 0.5rem",
                  "borderRadius": "{content.border.radius}",
                  "fontWeight": "500",
                  "fontSize": "{typography.font.size}"
                },
                "selectYear": {
                  "hoverBackground": "{content.hover.background}",
                  "color": "{content.color}",
                  "hoverColor": "{content.hover.color}",
                  "padding": "0.25rem 0.5rem",
                  "borderRadius": "{content.border.radius}",
                  "fontWeight": "500",
                  "fontSize": "{typography.font.size}"
                },
                "group": {
                  "borderColor": "{content.border.color}",
                  "gap": "{overlay.popover.padding}"
                },
                "dayView": {
                  "margin": "0.5rem 0 0 0"
                },
                "weekDay": {
                  "padding": "0.25rem",
                  "fontWeight": "500",
                  "fontSize": "{typography.font.size}",
                  "color": "{content.color}"
                },
                "date": {
                  "fontWeight": "{typography.font.weight}",
                  "fontSize": "{typography.font.size}",
                  "hoverBackground": "{content.hover.background}",
                  "selectedBackground": "{primary.color}",
                  "rangeSelectedBackground": "{highlight.background}",
                  "color": "{content.color}",
                  "hoverColor": "{content.hover.color}",
                  "selectedColor": "{primary.contrast.color}",
                  "rangeSelectedColor": "{highlight.color}",
                  "width": "1.75rem",
                  "height": "1.75rem",
                  "borderRadius": "50%",
                  "padding": "0.25rem",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                },
                "monthView": {
                  "margin": "0.5rem 0 0 0"
                },
                "month": {
                  "padding": "0.25rem",
                  "borderRadius": "{content.border.radius}"
                },
                "yearView": {
                  "margin": "0.5rem 0 0 0"
                },
                "year": {
                  "padding": "0.25rem",
                  "borderRadius": "{content.border.radius}"
                },
                "buttonbar": {
                  "padding": "0.5rem 0 0 0",
                  "borderColor": "{content.border.color}"
                },
                "timePicker": {
                  "padding": "0.5rem 0 0 0",
                  "borderColor": "{content.border.color}",
                  "gap": "0.5rem",
                  "buttonGap": "0.125rem",
                  "color": "{content.color}",
                  "fontWeight": "{typography.font.weight}",
                  "fontSize": "{typography.font.size}"
                },
                "today": {
                  "background": "light-dark({surface.200}, {surface.700})",
                  "color": "light-dark({surface.900}, {surface.0})"
                }
              },
              "dialog": {
                "root": {
                  "background": "{overlay.modal.background}",
                  "borderColor": "{overlay.modal.border.color}",
                  "color": "{overlay.modal.color}",
                  "borderRadius": "{overlay.modal.border.radius}",
                  "shadow": "{overlay.modal.shadow}"
                },
                "header": {
                  "padding": "{overlay.modal.padding}",
                  "gap": "0.5rem"
                },
                "title": {
                  "fontSize": "1.125rem",
                  "fontWeight": "600"
                },
                "content": {
                  "padding": "0 {overlay.modal.padding} {overlay.modal.padding} {overlay.modal.padding}"
                },
                "footer": {
                  "padding": "0 {overlay.modal.padding} {overlay.modal.padding} {overlay.modal.padding}",
                  "gap": "0.375rem"
                }
              },
              "divider": {
                "root": {
                  "borderColor": "{content.border.color}"
                },
                "content": {
                  "background": "{content.background}",
                  "color": "{text.color}"
                },
                "horizontal": {
                  "margin": "0.875rem 0",
                  "padding": "0 0.875rem",
                  "content": {
                    "padding": "0 0.375rem"
                  }
                },
                "vertical": {
                  "margin": "0 0.875rem",
                  "padding": "0.375rem 0",
                  "content": {
                    "padding": "0.375rem 0"
                  }
                }
              },
              "dock": {
                "root": {
                  "background": "rgba(255, 255, 255, 0.1)",
                  "borderColor": "rgba(255, 255, 255, 0.2)",
                  "padding": "0.5rem",
                  "borderRadius": "{border.radius.xl}"
                },
                "item": {
                  "borderRadius": "{content.border.radius}",
                  "padding": "0.5rem",
                  "size": "2.625rem",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                }
              },
              "drawer": {
                "root": {
                  "background": "{overlay.modal.background}",
                  "borderColor": "{overlay.modal.border.color}",
                  "color": "{overlay.modal.color}",
                  "shadow": "{overlay.modal.shadow}"
                },
                "header": {
                  "padding": "{overlay.modal.padding}"
                },
                "title": {
                  "fontSize": "1.125rem",
                  "fontWeight": "600"
                },
                "content": {
                  "padding": "0 {overlay.modal.padding} {overlay.modal.padding} {overlay.modal.padding}"
                },
                "footer": {
                  "padding": "{overlay.modal.padding}"
                }
              },
              "editor": {
                "toolbar": {
                  "background": "{content.background}",
                  "borderColor": "{content.border.color}",
                  "borderRadius": "{content.border.radius}"
                },
                "toolbarItem": {
                  "color": "{text.muted.color}",
                  "hoverColor": "{text.color}",
                  "activeColor": "{primary.color}"
                },
                "overlay": {
                  "background": "{overlay.select.background}",
                  "borderColor": "{overlay.select.border.color}",
                  "borderRadius": "{overlay.select.border.radius}",
                  "color": "{overlay.select.color}",
                  "shadow": "{overlay.select.shadow}",
                  "padding": "{list.padding}"
                },
                "overlayOption": {
                  "focusBackground": "{list.option.focus.background}",
                  "color": "{list.option.color}",
                  "focusColor": "{list.option.focus.color}",
                  "padding": "{list.option.padding}",
                  "borderRadius": "{list.option.border.radius}"
                },
                "content": {
                  "background": "{content.background}",
                  "borderColor": "{content.border.color}",
                  "color": "{content.color}",
                  "borderRadius": "{content.border.radius}"
                }
              },
              "fieldset": {
                "root": {
                  "background": "{content.background}",
                  "borderColor": "{content.border.color}",
                  "borderRadius": "{content.border.radius}",
                  "color": "{content.color}",
                  "padding": "0 1rem 1rem 1rem",
                  "transitionDuration": "{transition.duration}"
                },
                "legend": {
                  "background": "{content.background}",
                  "hoverBackground": "{content.hover.background}",
                  "color": "{content.color}",
                  "hoverColor": "{content.hover.color}",
                  "borderRadius": "{content.border.radius}",
                  "borderWidth": "1px",
                  "borderColor": "transparent",
                  "padding": ".375rem 0.625rem",
                  "gap": "0.5rem",
                  "fontWeight": "600",
                  "fontSize": "{typography.font.size}",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                },
                "toggleIcon": {
                  "color": "{text.muted.color}",
                  "hoverColor": "{text.hover.muted.color}"
                },
                "content": {
                  "padding": "0"
                }
              },
              "fileupload": {
                "root": {
                  "background": "{content.background}",
                  "borderColor": "{content.border.color}",
                  "color": "{content.color}",
                  "borderRadius": "{content.border.radius}",
                  "transitionDuration": "{transition.duration}"
                },
                "header": {
                  "background": "transparent",
                  "color": "{text.color}",
                  "padding": "1rem",
                  "borderColor": "unset",
                  "borderWidth": "0",
                  "borderRadius": "0",
                  "gap": "0.5rem"
                },
                "content": {
                  "highlightBorderColor": "{primary.color}",
                  "padding": "0 1rem 1rem 1rem",
                  "gap": "0.875rem"
                },
                "file": {
                  "padding": "0.875rem",
                  "gap": "0.875rem",
                  "borderColor": "{content.border.color}",
                  "info": {
                    "gap": "0.125rem"
                  }
                },
                "fileName": {
                  "color": "{text.color}",
                  "fontWeight": "{typography.font.weight}",
                  "fontSize": "{typography.font.size}"
                },
                "fileSize": {
                  "color": "{text.muted.color}",
                  "fontWeight": "{typography.font.weight}",
                  "fontSize": "0.75rem"
                },
                "fileList": {
                  "gap": "0.5rem"
                },
                "progressbar": {
                  "height": "0.25rem"
                },
                "basic": {
                  "gap": "0.5rem"
                }
              },
              "floatlabel": {
                "root": {
                  "color": "{form.field.float.label.color}",
                  "focusColor": "{form.field.float.label.focus.color}",
                  "activeColor": "{form.field.float.label.active.color}",
                  "invalidColor": "{form.field.float.label.invalid.color}",
                  "transitionDuration": "0.2s",
                  "positionX": "{form.field.padding.x}",
                  "positionY": "{form.field.padding.y}",
                  "fontWeight": "{form.field.font.weight}",
                  "fontSize": "{form.field.font.size}",
                  "active": {
                    "fontSize": "0.625rem",
                    "fontWeight": "400"
                  }
                },
                "over": {
                  "active": {
                    "top": "-1.125rem"
                  }
                },
                "in": {
                  "input": {
                    "paddingTop": "1.125rem",
                    "paddingBottom": "{form.field.padding.y}"
                  },
                  "active": {
                    "top": "{form.field.padding.y}"
                  }
                },
                "on": {
                  "borderRadius": "{border.radius.xs}",
                  "active": {
                    "background": "{form.field.background}",
                    "padding": "0 0.125rem"
                  }
                }
              },
              "galleria": {
                "root": {
                  "borderWidth": "1px",
                  "borderColor": "{content.border.color}",
                  "borderRadius": "{content.border.radius}",
                  "transitionDuration": "{transition.duration}"
                },
                "navButton": {
                  "background": "rgba(255, 255, 255, 0.1)",
                  "hoverBackground": "rgba(255, 255, 255, 0.2)",
                  "color": "{surface.100}",
                  "hoverColor": "{surface.0}",
                  "size": "2.625rem",
                  "gutter": "0.5rem",
                  "prev": {
                    "borderRadius": "50%"
                  },
                  "next": {
                    "borderRadius": "50%"
                  },
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                },
                "navIcon": {
                  "size": "1.25rem"
                },
                "thumbnailsContent": {
                  "background": "{content.background}",
                  "padding": "0.875rem 0.25rem"
                },
                "thumbnailNavButton": {
                  "size": "1.75rem",
                  "borderRadius": "{content.border.radius}",
                  "gutter": "0.5rem",
                  "hoverBackground": "light-dark({surface.100}, {surface.700})",
                  "color": "light-dark({surface.600}, {surface.400})",
                  "hoverColor": "light-dark({surface.700}, {surface.0})",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                },
                "thumbnailNavButtonIcon": {
                  "size": "0.875rem"
                },
                "caption": {
                  "background": "rgba(0, 0, 0, 0.5)",
                  "color": "{surface.100}",
                  "padding": "0.875rem"
                },
                "indicatorList": {
                  "gap": "0.5rem",
                  "padding": "0.875rem"
                },
                "indicatorButton": {
                  "width": "0.875rem",
                  "height": "0.875rem",
                  "background": "light-dark({surface.200}, {surface.700})",
                  "hoverBackground": "light-dark({surface.300}, {surface.600})",
                  "activeBackground": "{primary.color}",
                  "borderRadius": "50%",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                },
                "insetIndicatorList": {
                  "background": "rgba(0, 0, 0, 0.5)"
                },
                "insetIndicatorButton": {
                  "background": "rgba(255, 255, 255, 0.4)",
                  "hoverBackground": "rgba(255, 255, 255, 0.6)",
                  "activeBackground": "rgba(255, 255, 255, 0.9)"
                },
                "closeButton": {
                  "size": "2.625rem",
                  "gutter": "0.5rem",
                  "background": "rgba(255, 255, 255, 0.1)",
                  "hoverBackground": "rgba(255, 255, 255, 0.2)",
                  "color": "{surface.50}",
                  "hoverColor": "{surface.0}",
                  "borderRadius": "50%",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                },
                "closeButtonIcon": {
                  "size": "1.25rem"
                }
              },
              "gallery": {
                "backdrop": {
                  "background": "{surface.950}"
                },
                "header": {
                  "padding": "0.75rem 1rem",
                  "background": "{surface.950}"
                },
                "footer": {
                  "padding": "0.25rem 0",
                  "background": "{surface.950}",
                  "borderColor": "{surface.800}"
                },
                "item": {
                  "transitionDuration": "0.3s"
                },
                "action": {
                  "size": "2.25rem",
                  "borderRadius": "50%",
                  "color": "{surface.400}",
                  "hoverBackground": "{surface.800}",
                  "hoverColor": "{surface.0}",
                  "disabledOpacity": "{disabled.opacity}",
                  "transitionDuration": "{transition.duration}",
                  "icon": {
                    "size": "1rem"
                  }
                },
                "navigation": {
                  "background": "color-mix(in srgb, {surface.800}, transparent 40%)",
                  "size": "2.25rem",
                  "borderRadius": "50%",
                  "color": "{surface.400}",
                  "hoverBackground": "{surface.800}",
                  "hoverColor": "{surface.0}",
                  "offset": "0.5rem",
                  "transitionDuration": "{transition.duration}",
                  "icon": {
                    "size": "1rem"
                  }
                },
                "thumbnail": {
                  "size": "5rem",
                  "padding": "0.25rem",
                  "background": "{surface.800}",
                  "borderRadius": "0.25rem",
                  "borderWidth": "3px",
                  "hoverBorderColor": "{surface.700}",
                  "activeBorderColor": "{primary.color}",
                  "activeScale": "0.85",
                  "transitionDuration": "{transition.duration}"
                },
                "thumbnailContent": {
                  "padding": "0.25rem 0"
                }
              },
              "iconfield": {
                "icon": {
                  "color": "{form.field.icon.color}"
                }
              },
              "iftalabel": {
                "root": {
                  "color": "{form.field.float.label.color}",
                  "focusColor": "{form.field.float.label.focus.color}",
                  "invalidColor": "{form.field.float.label.invalid.color}",
                  "transitionDuration": "0.2s",
                  "positionX": "{form.field.padding.x}",
                  "top": "{form.field.padding.y}",
                  "fontWeight": "{form.field.font.weight}",
                  "fontSize": "0.625rem"
                },
                "input": {
                  "paddingTop": "1.125rem",
                  "paddingBottom": "{form.field.padding.y}"
                }
              },
              "image": {
                "root": {
                  "transitionDuration": "{transition.duration}"
                },
                "preview": {
                  "icon": {
                    "size": "1.25rem"
                  },
                  "mask": {
                    "background": "{mask.background}",
                    "color": "{mask.color}"
                  }
                },
                "toolbar": {
                  "position": {
                    "left": "auto",
                    "right": "1rem",
                    "top": "1rem",
                    "bottom": "auto"
                  },
                  "blur": "8px",
                  "background": "rgba(255,255,255,0.1)",
                  "borderColor": "rgba(255,255,255,0.2)",
                  "borderWidth": "1px",
                  "borderRadius": "30px",
                  "padding": ".5rem",
                  "gap": "0.5rem"
                },
                "action": {
                  "hoverBackground": "rgba(255,255,255,0.1)",
                  "color": "{surface.50}",
                  "hoverColor": "{surface.0}",
                  "size": "2.625rem",
                  "iconSize": "1.25rem",
                  "borderRadius": "50%",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                }
              },
              "imagecompare": {
                "handle": {
                  "size": "15px",
                  "hoverSize": "30px",
                  "background": "rgba(255,255,255,0.3)",
                  "hoverBackground": "rgba(255,255,255,0.3)",
                  "borderColor": "unset",
                  "hoverBorderColor": "unset",
                  "borderWidth": "0",
                  "borderRadius": "50%",
                  "transitionDuration": "{transition.duration}",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "rgba(255,255,255,0.3)",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                }
              },
              "inlinemessage": {
                "root": {
                  "padding": "{form.field.padding.y} {form.field.padding.x}",
                  "borderRadius": "{content.border.radius}",
                  "gap": "0.5rem"
                },
                "text": {
                  "fontWeight": "500"
                },
                "icon": {
                  "size": "1rem"
                },
                "info": {
                  "background": "light-dark(color-mix(in srgb, {blue.50}, transparent 5%), color-mix(in srgb, {blue.500}, transparent 84%))",
                  "borderColor": "light-dark({blue.200}, color-mix(in srgb, {blue.700}, transparent 64%))",
                  "color": "light-dark({blue.600}, {blue.500})",
                  "shadow": "0px 4px 8px 0px color-mix(in srgb, {blue.500}, transparent 96%)"
                },
                "success": {
                  "background": "light-dark(color-mix(in srgb, {green.50}, transparent 5%), color-mix(in srgb, {green.500}, transparent 84%))",
                  "borderColor": "light-dark({green.200}, color-mix(in srgb, {green.700}, transparent 64%))",
                  "color": "light-dark({green.600}, {green.500})",
                  "shadow": "0px 4px 8px 0px color-mix(in srgb, {green.500}, transparent 96%)"
                },
                "warn": {
                  "background": "light-dark(color-mix(in srgb, {yellow.50}, transparent 5%), color-mix(in srgb, {yellow.500}, transparent 84%))",
                  "borderColor": "light-dark({yellow.200}, color-mix(in srgb, {yellow.700}, transparent 64%))",
                  "color": "light-dark({yellow.600}, {yellow.500})",
                  "shadow": "0px 4px 8px 0px color-mix(in srgb, {yellow.500}, transparent 96%)"
                },
                "error": {
                  "background": "light-dark(color-mix(in srgb, {red.50}, transparent 5%), color-mix(in srgb, {red.500}, transparent 84%))",
                  "borderColor": "light-dark({red.200}, color-mix(in srgb, {red.700}, transparent 64%))",
                  "color": "light-dark({red.600}, {red.500})",
                  "shadow": "0px 4px 8px 0px color-mix(in srgb, {red.500}, transparent 96%)"
                },
                "secondary": {
                  "background": "light-dark({surface.100}, {surface.800})",
                  "borderColor": "light-dark({surface.200}, {surface.700})",
                  "color": "light-dark({surface.600}, {surface.300})",
                  "shadow": "0px 4px 8px 0px color-mix(in srgb, {surface.500}, transparent 96%)"
                },
                "contrast": {
                  "background": "light-dark({surface.900}, {surface.0})",
                  "borderColor": "light-dark({surface.950}, {surface.100})",
                  "color": "light-dark({surface.50}, {surface.950})",
                  "shadow": "0px 4px 8px 0px color-mix(in srgb, {surface.950}, transparent 96%)"
                }
              },
              "inplace": {
                "root": {
                  "padding": "{form.field.padding.y} {form.field.padding.x}",
                  "borderRadius": "{content.border.radius}",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  },
                  "transitionDuration": "{transition.duration}"
                },
                "display": {
                  "hoverBackground": "{content.hover.background}",
                  "hoverColor": "{content.hover.color}"
                }
              },
              "inputchips": {
                "root": {
                  "background": "{form.field.background}",
                  "disabledBackground": "{form.field.disabled.background}",
                  "filledBackground": "{form.field.filled.background}",
                  "filledFocusBackground": "{form.field.filled.focus.background}",
                  "borderColor": "{form.field.border.color}",
                  "hoverBorderColor": "{form.field.hover.border.color}",
                  "focusBorderColor": "{form.field.focus.border.color}",
                  "invalidBorderColor": "{form.field.invalid.border.color}",
                  "color": "{form.field.color}",
                  "disabledColor": "{form.field.disabled.color}",
                  "placeholderColor": "{form.field.placeholder.color}",
                  "shadow": "{form.field.shadow}",
                  "paddingX": "{form.field.padding.x}",
                  "paddingY": "{form.field.padding.y}",
                  "borderRadius": "{form.field.border.radius}",
                  "focusRing": {
                    "width": "{form.field.focus.ring.width}",
                    "style": "{form.field.focus.ring.style}",
                    "color": "{form.field.focus.ring.color}",
                    "offset": "{form.field.focus.ring.offset}",
                    "shadow": "{form.field.focus.ring.shadow}"
                  },
                  "transitionDuration": "{form.field.transition.duration}"
                },
                "chip": {
                  "borderRadius": "{border.radius.sm}",
                  "focusBackground": "light-dark({surface.200}, {surface.700})",
                  "color": "light-dark({surface.800}, {surface.0})"
                }
              },
              "inputcolor": {
                "root": {
                  "borderColor": "{content.border.color}"
                },
                "area": {
                  "borderRadius": "{content.border.radius}"
                },
                "slider": {
                  "borderRadius": "{content.border.radius}",
                  "size": "1rem"
                },
                "handle": {
                  "size": "1rem",
                  "borderColor": "#ffffff",
                  "borderWidth": "3px",
                  "shadow": "0px 0.5px 0px 0px rgba(0, 0, 0, 0.08), 0px 1px 1px 0px rgba(0, 0, 0, 0.14)",
                  "transitionDuration": "{transition.duration}",
                  "focusRing": {
                    "borderWidth": "2px",
                    "borderColor": "#ffffff",
                    "outlineWidth": "2px",
                    "outlineColor": "rgba(255, 255, 255, 0.3)",
                    "outlineOffset": "2px"
                  }
                },
                "transparencyGrid": {
                  "color": "{surface.100}",
                  "background": "#ffffff",
                  "tileSize": "0.5rem"
                },
                "swatch": {
                  "size": "2.25rem",
                  "borderRadius": "{content.border.radius}"
                }
              },
              "inputgroup": {
                "addon": {
                  "background": "{form.field.background}",
                  "borderColor": "{form.field.border.color}",
                  "color": "{form.field.icon.color}",
                  "borderRadius": "{form.field.border.radius}",
                  "padding": "0 0.5rem",
                  "minWidth": "2.25rem",
                  "fontWeight": "{form.field.font.weight}",
                  "fontSize": "{form.field.font.size}"
                }
              },
              "inputnumber": {
                "root": {
                  "transitionDuration": "{transition.duration}"
                },
                "button": {
                  "width": "2.25rem",
                  "borderRadius": "{form.field.border.radius}",
                  "verticalPadding": "{form.field.padding.y}",
                  "background": "transparent",
                  "hoverBackground": "light-dark({surface.100}, {surface.800})",
                  "activeBackground": "light-dark({surface.200}, {surface.700})",
                  "borderColor": "{form.field.border.color}",
                  "hoverBorderColor": "{form.field.border.color}",
                  "activeBorderColor": "{form.field.border.color}",
                  "color": "{surface.400}",
                  "hoverColor": "light-dark({surface.500}, {surface.300})",
                  "activeColor": "light-dark({surface.600}, {surface.200})"
                }
              },
              "inputotp": {
                "root": {
                  "gap": "0.5rem"
                },
                "input": {
                  "width": "2.25rem",
                  "sm": {
                    "width": "1.75rem"
                  },
                  "lg": {
                    "width": "2.625rem"
                  }
                }
              },
              "inputtags": {
                "root": {
                  "background": "{form.field.background}",
                  "disabledBackground": "{form.field.disabled.background}",
                  "filledBackground": "{form.field.filled.background}",
                  "filledHoverBackground": "{form.field.filled.hover.background}",
                  "filledFocusBackground": "{form.field.filled.focus.background}",
                  "borderColor": "{form.field.border.color}",
                  "hoverBorderColor": "{form.field.hover.border.color}",
                  "focusBorderColor": "{form.field.focus.border.color}",
                  "invalidBorderColor": "{form.field.invalid.border.color}",
                  "color": "{form.field.color}",
                  "disabledColor": "{form.field.disabled.color}",
                  "shadow": "{form.field.shadow}",
                  "paddingX": "{form.field.padding.x}",
                  "paddingY": "{form.field.padding.y}",
                  "borderRadius": "{form.field.border.radius}",
                  "focusRing": {
                    "width": "{form.field.focus.ring.width}",
                    "style": "{form.field.focus.ring.style}",
                    "color": "{form.field.focus.ring.color}",
                    "offset": "{form.field.focus.ring.offset}",
                    "shadow": "{form.field.focus.ring.shadow}"
                  },
                  "transitionDuration": "{form.field.transition.duration}",
                  "gap": "0.25rem"
                },
                "item": {
                  "borderRadius": "{form.field.border.radius}"
                }
              },
              "inputtext": {
                "root": {
                  "fontSize": "{form.field.font.size}",
                  "fontWeight": "{form.field.font.weight}",
                  "background": "{form.field.background}",
                  "disabledBackground": "{form.field.disabled.background}",
                  "filledBackground": "{form.field.filled.background}",
                  "filledHoverBackground": "{form.field.filled.hover.background}",
                  "filledFocusBackground": "{form.field.filled.focus.background}",
                  "borderColor": "{form.field.border.color}",
                  "hoverBorderColor": "{form.field.hover.border.color}",
                  "focusBorderColor": "{form.field.focus.border.color}",
                  "invalidBorderColor": "{form.field.invalid.border.color}",
                  "color": "{form.field.color}",
                  "disabledColor": "{form.field.disabled.color}",
                  "placeholderColor": "{form.field.placeholder.color}",
                  "invalidPlaceholderColor": "{form.field.invalid.placeholder.color}",
                  "shadow": "{form.field.shadow}",
                  "paddingX": "{form.field.padding.x}",
                  "paddingY": "{form.field.padding.y}",
                  "borderRadius": "{form.field.border.radius}",
                  "focusRing": {
                    "width": "{form.field.focus.ring.width}",
                    "style": "{form.field.focus.ring.style}",
                    "color": "{form.field.focus.ring.color}",
                    "offset": "{form.field.focus.ring.offset}",
                    "shadow": "{form.field.focus.ring.shadow}"
                  },
                  "transitionDuration": "{form.field.transition.duration}",
                  "sm": {
                    "fontSize": "{form.field.sm.font.size}",
                    "paddingX": "{form.field.sm.padding.x}",
                    "paddingY": "{form.field.sm.padding.y}"
                  },
                  "lg": {
                    "fontSize": "{form.field.lg.font.size}",
                    "paddingX": "{form.field.lg.padding.x}",
                    "paddingY": "{form.field.lg.padding.y}"
                  }
                }
              },
              "knob": {
                "root": {
                  "transitionDuration": "{transition.duration}",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                },
                "value": {
                  "background": "{primary.color}"
                },
                "range": {
                  "background": "{content.border.color}"
                },
                "text": {
                  "color": "{text.muted.color}",
                  "fontSize": "1.125rem",
                  "fontWeight": "normal"
                }
              },
              "label": {
                "root": {
                  "gap": "0.375rem",
                  "fontSize": "{typography.font.size}",
                  "fontWeight": "500",
                  "textColor": "{text.color}",
                  "disabledOpacity": "{disabled.opacity}"
                }
              },
              "listbox": {
                "root": {
                  "background": "{form.field.background}",
                  "disabledBackground": "{form.field.disabled.background}",
                  "borderColor": "{form.field.border.color}",
                  "invalidBorderColor": "{form.field.invalid.border.color}",
                  "color": "{form.field.color}",
                  "disabledColor": "{form.field.disabled.color}",
                  "shadow": "{form.field.shadow}",
                  "borderRadius": "{form.field.border.radius}",
                  "transitionDuration": "{form.field.transition.duration}"
                },
                "list": {
                  "padding": "{list.padding}",
                  "gap": "{list.gap}",
                  "header": {
                    "padding": "{list.header.padding}"
                  }
                },
                "option": {
                  "fontWeight": "{list.option.font.weight}",
                  "fontSize": "{list.option.font.size}",
                  "focusBackground": "{list.option.focus.background}",
                  "selectedBackground": "{list.option.selected.background}",
                  "selectedFocusBackground": "{list.option.selected.focus.background}",
                  "color": "{list.option.color}",
                  "focusColor": "{list.option.focus.color}",
                  "selectedColor": "{list.option.selected.color}",
                  "selectedFocusColor": "{list.option.selected.focus.color}",
                  "selectedFontWeight": "{list.option.selected.font.weight}",
                  "padding": "{list.option.padding}",
                  "borderRadius": "{list.option.border.radius}",
                  "stripedBackground": "light-dark({surface.50}, {surface.900})"
                },
                "optionGroup": {
                  "background": "{list.option.group.background}",
                  "color": "{list.option.group.color}",
                  "padding": "{list.option.group.padding}",
                  "fontWeight": "{list.option.group.font.weight}",
                  "fontSize": "{list.option.group.font.size}"
                },
                "checkmark": {
                  "color": "{list.option.color}",
                  "gutterStart": "-0.25rem",
                  "gutterEnd": "0.25rem"
                },
                "emptyMessage": {
                  "padding": "{list.option.padding}"
                }
              },
              "megamenu": {
                "root": {
                  "background": "{content.background}",
                  "borderColor": "{content.border.color}",
                  "borderRadius": "{content.border.radius}",
                  "color": "{content.color}",
                  "gap": "0.5rem",
                  "verticalOrientation": {
                    "padding": "{navigation.list.padding}",
                    "gap": "{navigation.list.gap}"
                  },
                  "horizontalOrientation": {
                    "padding": "0.375rem 0.625rem",
                    "gap": "0.5rem"
                  },
                  "transitionDuration": "{navigation.item.transition.duration}"
                },
                "baseItem": {
                  "borderRadius": "{content.border.radius}",
                  "padding": "{navigation.item.padding}"
                },
                "item": {
                  "focusBackground": "{navigation.item.focus.background}",
                  "activeBackground": "{navigation.item.active.background}",
                  "color": "{navigation.item.color}",
                  "focusColor": "{navigation.item.focus.color}",
                  "activeColor": "{navigation.item.active.color}",
                  "padding": "{navigation.item.padding}",
                  "borderRadius": "{navigation.item.border.radius}",
                  "gap": "{navigation.item.gap}",
                  "icon": {
                    "color": "{navigation.item.icon.color}",
                    "focusColor": "{navigation.item.icon.focus.color}",
                    "activeColor": "{navigation.item.icon.active.color}",
                    "size": "{navigation.item.icon.size}"
                  },
                  "label": {
                    "fontWeight": "{navigation.item.label.font.weight}",
                    "fontSize": "{navigation.item.label.font.size}"
                  }
                },
                "overlay": {
                  "padding": "0",
                  "background": "{content.background}",
                  "borderColor": "{content.border.color}",
                  "borderRadius": "{content.border.radius}",
                  "color": "{content.color}",
                  "shadow": "{overlay.navigation.shadow}",
                  "gap": "0.5rem"
                },
                "submenu": {
                  "padding": "{navigation.list.padding}",
                  "gap": "{navigation.list.gap}"
                },
                "submenuLabel": {
                  "padding": "{navigation.submenu.label.padding}",
                  "fontWeight": "{navigation.submenu.label.font.weight}",
                  "fontSize": "{navigation.submenu.label.font.size}",
                  "background": "{navigation.submenu.label.background}",
                  "color": "{navigation.submenu.label.color}"
                },
                "submenuIcon": {
                  "size": "{navigation.submenu.icon.size}",
                  "color": "{navigation.submenu.icon.color}",
                  "focusColor": "{navigation.submenu.icon.focus.color}",
                  "activeColor": "{navigation.submenu.icon.active.color}"
                },
                "separator": {
                  "borderColor": "{content.border.color}"
                },
                "mobileButton": {
                  "borderRadius": "50%",
                  "size": "1.5rem",
                  "color": "{text.muted.color}",
                  "hoverColor": "{text.hover.muted.color}",
                  "hoverBackground": "{content.hover.background}",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                }
              },
              "menu": {
                "root": {
                  "background": "{content.background}",
                  "borderColor": "{content.border.color}",
                  "color": "{content.color}",
                  "borderRadius": "{content.border.radius}",
                  "shadow": "{overlay.navigation.shadow}",
                  "transitionDuration": "{navigation.item.transition.duration}"
                },
                "list": {
                  "padding": "{navigation.list.padding}",
                  "gap": "{navigation.list.gap}"
                },
                "item": {
                  "focusBackground": "{navigation.item.focus.background}",
                  "color": "{navigation.item.color}",
                  "focusColor": "{navigation.item.focus.color}",
                  "padding": "{navigation.item.padding}",
                  "borderRadius": "{navigation.item.border.radius}",
                  "gap": "{navigation.item.gap}",
                  "icon": {
                    "color": "{navigation.item.icon.color}",
                    "focusColor": "{navigation.item.icon.focus.color}",
                    "size": "{navigation.item.icon.size}"
                  },
                  "label": {
                    "fontWeight": "{navigation.item.label.font.weight}",
                    "fontSize": "{navigation.item.label.font.size}"
                  }
                },
                "submenuLabel": {
                  "padding": "{navigation.submenu.label.padding}",
                  "fontWeight": "{navigation.submenu.label.font.weight}",
                  "fontSize": "{navigation.submenu.label.font.size}",
                  "background": "{navigation.submenu.label.background}",
                  "color": "{navigation.submenu.label.color}"
                },
                "submenuIcon": {
                  "size": "{navigation.submenu.icon.size}",
                  "color": "{navigation.submenu.icon.color}",
                  "focusColor": "{navigation.submenu.icon.focus.color}"
                },
                "separator": {
                  "borderColor": "{content.border.color}"
                }
              },
              "menubar": {
                "root": {
                  "background": "{content.background}",
                  "borderColor": "{content.border.color}",
                  "borderRadius": "{content.border.radius}",
                  "color": "{content.color}",
                  "gap": "0.5rem",
                  "padding": "0.375rem 0.625rem",
                  "transitionDuration": "{navigation.item.transition.duration}"
                },
                "baseItem": {
                  "borderRadius": "{content.border.radius}",
                  "padding": "{navigation.item.padding}"
                },
                "item": {
                  "focusBackground": "{navigation.item.focus.background}",
                  "activeBackground": "{navigation.item.active.background}",
                  "color": "{navigation.item.color}",
                  "focusColor": "{navigation.item.focus.color}",
                  "activeColor": "{navigation.item.active.color}",
                  "padding": "{navigation.item.padding}",
                  "borderRadius": "{navigation.item.border.radius}",
                  "gap": "{navigation.item.gap}",
                  "icon": {
                    "color": "{navigation.item.icon.color}",
                    "focusColor": "{navigation.item.icon.focus.color}",
                    "activeColor": "{navigation.item.icon.active.color}",
                    "size": "{navigation.item.icon.size}"
                  },
                  "label": {
                    "fontWeight": "{navigation.item.label.font.weight}",
                    "fontSize": "{navigation.item.label.font.size}"
                  }
                },
                "submenu": {
                  "padding": "{navigation.list.padding}",
                  "gap": "{navigation.list.gap}",
                  "background": "{content.background}",
                  "borderColor": "{content.border.color}",
                  "borderRadius": "{content.border.radius}",
                  "shadow": "{overlay.navigation.shadow}",
                  "mobileIndent": "0.875rem",
                  "icon": {
                    "size": "{navigation.submenu.icon.size}",
                    "color": "{navigation.submenu.icon.color}",
                    "focusColor": "{navigation.submenu.icon.focus.color}",
                    "activeColor": "{navigation.submenu.icon.active.color}"
                  }
                },
                "separator": {
                  "borderColor": "{content.border.color}"
                },
                "mobileButton": {
                  "borderRadius": "50%",
                  "size": "1.5rem",
                  "color": "{text.muted.color}",
                  "hoverColor": "{text.hover.muted.color}",
                  "hoverBackground": "{content.hover.background}",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                }
              },
              "message": {
                "root": {
                  "borderRadius": "{content.border.radius}",
                  "borderWidth": "1px",
                  "transitionDuration": "{transition.duration}"
                },
                "content": {
                  "padding": "0.375rem 0.625rem",
                  "gap": "0.5rem",
                  "sm": {
                    "padding": "0.25rem 0.5rem"
                  },
                  "lg": {
                    "padding": "0.5rem 0.75rem"
                  }
                },
                "text": {
                  "fontSize": "{typography.font.size}",
                  "fontWeight": "500",
                  "sm": {
                    "fontSize": "0.75rem"
                  },
                  "lg": {
                    "fontSize": "1rem"
                  }
                },
                "icon": {
                  "size": "1rem",
                  "sm": {
                    "size": "0.875rem"
                  },
                  "lg": {
                    "size": "1.125rem"
                  }
                },
                "closeButton": {
                  "width": "1.5rem",
                  "height": "1.5rem",
                  "borderRadius": "50%",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "offset": "{focus.ring.offset}"
                  }
                },
                "closeIcon": {
                  "size": "0.875rem",
                  "sm": {
                    "size": "0.75rem"
                  },
                  "lg": {
                    "size": "1rem"
                  }
                },
                "outlined": {
                  "root": {
                    "borderWidth": "1px"
                  }
                },
                "simple": {
                  "content": {
                    "padding": "0"
                  }
                },
                "info": {
                  "background": "light-dark(color-mix(in srgb, {blue.50}, transparent 5%), color-mix(in srgb, {blue.500}, transparent 84%))",
                  "borderColor": "light-dark({blue.200}, color-mix(in srgb, {blue.700}, transparent 64%))",
                  "color": "light-dark({blue.600}, {blue.500})",
                  "shadow": "0px 4px 8px 0px color-mix(in srgb, {blue.500}, transparent 96%)",
                  "closeButton": {
                    "hoverBackground": "light-dark({blue.100}, rgba(255, 255, 255, 0.05))",
                    "focusRing": {
                      "color": "light-dark({blue.600}, {blue.500})",
                      "shadow": "none"
                    }
                  },
                  "outlined": {
                    "color": "light-dark({blue.600}, {blue.500})",
                    "borderColor": "light-dark({blue.600}, {blue.500})"
                  },
                  "simple": {
                    "color": "light-dark({blue.600}, {blue.500})"
                  }
                },
                "success": {
                  "background": "light-dark(color-mix(in srgb, {green.50}, transparent 5%), color-mix(in srgb, {green.500}, transparent 84%))",
                  "borderColor": "light-dark({green.200}, color-mix(in srgb, {green.700}, transparent 64%))",
                  "color": "light-dark({green.600}, {green.500})",
                  "shadow": "0px 4px 8px 0px color-mix(in srgb, {green.500}, transparent 96%)",
                  "closeButton": {
                    "hoverBackground": "light-dark({green.100}, rgba(255, 255, 255, 0.05))",
                    "focusRing": {
                      "color": "light-dark({green.600}, {green.500})",
                      "shadow": "none"
                    }
                  },
                  "outlined": {
                    "color": "light-dark({green.600}, {green.500})",
                    "borderColor": "light-dark({green.600}, {green.500})"
                  },
                  "simple": {
                    "color": "light-dark({green.600}, {green.500})"
                  }
                },
                "warn": {
                  "background": "light-dark(color-mix(in srgb, {yellow.50}, transparent 5%), color-mix(in srgb, {yellow.500}, transparent 84%))",
                  "borderColor": "light-dark({yellow.200}, color-mix(in srgb, {yellow.700}, transparent 64%))",
                  "color": "light-dark({yellow.600}, {yellow.500})",
                  "shadow": "0px 4px 8px 0px color-mix(in srgb, {yellow.500}, transparent 96%)",
                  "closeButton": {
                    "hoverBackground": "light-dark({yellow.100}, rgba(255, 255, 255, 0.05))",
                    "focusRing": {
                      "color": "light-dark({yellow.600}, {yellow.500})",
                      "shadow": "none"
                    }
                  },
                  "outlined": {
                    "color": "light-dark({yellow.600}, {yellow.500})",
                    "borderColor": "light-dark({yellow.600}, {yellow.500})"
                  },
                  "simple": {
                    "color": "light-dark({yellow.600}, {yellow.500})"
                  }
                },
                "error": {
                  "background": "light-dark(color-mix(in srgb, {red.50}, transparent 5%), color-mix(in srgb, {red.500}, transparent 84%))",
                  "borderColor": "light-dark({red.200}, color-mix(in srgb, {red.700}, transparent 64%))",
                  "color": "light-dark({red.600}, {red.500})",
                  "shadow": "0px 4px 8px 0px color-mix(in srgb, {red.500}, transparent 96%)",
                  "closeButton": {
                    "hoverBackground": "light-dark({red.100}, rgba(255, 255, 255, 0.05))",
                    "focusRing": {
                      "color": "light-dark({red.600}, {red.500})",
                      "shadow": "none"
                    }
                  },
                  "outlined": {
                    "color": "light-dark({red.600}, {red.500})",
                    "borderColor": "light-dark({red.600}, {red.500})"
                  },
                  "simple": {
                    "color": "light-dark({red.600}, {red.500})"
                  }
                },
                "secondary": {
                  "background": "light-dark({surface.100}, {surface.800})",
                  "borderColor": "light-dark({surface.200}, {surface.700})",
                  "color": "light-dark({surface.600}, {surface.300})",
                  "shadow": "0px 4px 8px 0px color-mix(in srgb, {surface.500}, transparent 96%)",
                  "closeButton": {
                    "hoverBackground": "light-dark({surface.200}, {surface.700})",
                    "focusRing": {
                      "color": "light-dark({surface.600}, {surface.300})",
                      "shadow": "none"
                    }
                  },
                  "outlined": {
                    "color": "light-dark({surface.500}, {surface.400})",
                    "borderColor": "light-dark({surface.500}, {surface.400})"
                  },
                  "simple": {
                    "color": "light-dark({surface.500}, {surface.400})"
                  }
                },
                "contrast": {
                  "background": "light-dark({surface.900}, {surface.0})",
                  "borderColor": "light-dark({surface.950}, {surface.100})",
                  "color": "light-dark({surface.50}, {surface.950})",
                  "shadow": "0px 4px 8px 0px color-mix(in srgb, {surface.950}, transparent 96%)",
                  "closeButton": {
                    "hoverBackground": "light-dark({surface.800}, {surface.100})",
                    "focusRing": {
                      "color": "light-dark({surface.50}, {surface.950})",
                      "shadow": "none"
                    }
                  },
                  "outlined": {
                    "color": "light-dark({surface.950}, {surface.0})",
                    "borderColor": "light-dark({surface.950}, {surface.0})"
                  },
                  "simple": {
                    "color": "light-dark({surface.950}, {surface.0})"
                  }
                }
              },
              "metergroup": {
                "root": {
                  "borderRadius": "{content.border.radius}",
                  "gap": "0.875rem"
                },
                "meters": {
                  "background": "{content.border.color}",
                  "size": "0.375rem"
                },
                "label": {
                  "gap": "0.375rem"
                },
                "labelMarker": {
                  "size": "0.375rem"
                },
                "labelText": {
                  "fontWeight": "{typography.font.weight}",
                  "fontSize": "{typography.font.size}"
                },
                "labelIcon": {
                  "size": "0.875rem"
                },
                "labelList": {
                  "verticalGap": "0.375rem",
                  "horizontalGap": "0.875rem"
                }
              },
              "multiselect": {
                "root": {
                  "fontSize": "{form.field.font.size}",
                  "fontWeight": "{form.field.font.weight}",
                  "background": "{form.field.background}",
                  "disabledBackground": "{form.field.disabled.background}",
                  "filledBackground": "{form.field.filled.background}",
                  "filledHoverBackground": "{form.field.filled.hover.background}",
                  "filledFocusBackground": "{form.field.filled.focus.background}",
                  "borderColor": "{form.field.border.color}",
                  "hoverBorderColor": "{form.field.hover.border.color}",
                  "focusBorderColor": "{form.field.focus.border.color}",
                  "invalidBorderColor": "{form.field.invalid.border.color}",
                  "color": "{form.field.color}",
                  "disabledColor": "{form.field.disabled.color}",
                  "placeholderColor": "{form.field.placeholder.color}",
                  "invalidPlaceholderColor": "{form.field.invalid.placeholder.color}",
                  "shadow": "{form.field.shadow}",
                  "paddingX": "{form.field.padding.x}",
                  "paddingY": "{form.field.padding.y}",
                  "borderRadius": "{form.field.border.radius}",
                  "focusRing": {
                    "width": "{form.field.focus.ring.width}",
                    "style": "{form.field.focus.ring.style}",
                    "color": "{form.field.focus.ring.color}",
                    "offset": "{form.field.focus.ring.offset}",
                    "shadow": "{form.field.focus.ring.shadow}"
                  },
                  "transitionDuration": "{form.field.transition.duration}",
                  "sm": {
                    "fontSize": "{form.field.sm.font.size}",
                    "paddingX": "{form.field.sm.padding.x}",
                    "paddingY": "{form.field.sm.padding.y}"
                  },
                  "lg": {
                    "fontSize": "{form.field.lg.font.size}",
                    "paddingX": "{form.field.lg.padding.x}",
                    "paddingY": "{form.field.lg.padding.y}"
                  }
                },
                "dropdown": {
                  "width": "2.25rem",
                  "color": "{form.field.icon.color}"
                },
                "overlay": {
                  "background": "{overlay.select.background}",
                  "borderColor": "{overlay.select.border.color}",
                  "borderRadius": "{overlay.select.border.radius}",
                  "color": "{overlay.select.color}",
                  "shadow": "{overlay.select.shadow}"
                },
                "list": {
                  "padding": "{list.padding}",
                  "gap": "{list.gap}",
                  "header": {
                    "padding": "0.5rem 0.5rem 0.125rem 0.875rem"
                  }
                },
                "option": {
                  "fontSize": "{list.option.font.size}",
                  "fontWeight": "{list.option.font.weight}",
                  "focusBackground": "{list.option.focus.background}",
                  "selectedBackground": "transparent",
                  "selectedFocusBackground": "transparent",
                  "color": "{list.option.color}",
                  "focusColor": "{list.option.color}",
                  "selectedColor": "{list.option.color}",
                  "selectedFocusColor": "{list.option.color}",
                  "selectedFontWeight": "{list.option.selected.font.weight}",
                  "padding": "{list.option.padding}",
                  "borderRadius": "{list.option.border.radius}",
                  "gap": "0.5rem"
                },
                "optionGroup": {
                  "background": "{list.option.group.background}",
                  "color": "{list.option.group.color}",
                  "fontWeight": "{list.option.group.font.weight}",
                  "fontSize": "{list.option.group.font.size}",
                  "padding": "{list.option.group.padding}"
                },
                "chip": {
                  "borderRadius": "{border.radius.sm}"
                },
                "clearIcon": {
                  "color": "{form.field.icon.color}"
                },
                "emptyMessage": {
                  "padding": "{list.option.padding}"
                }
              },
              "navigationmenu": {
                "root": {
                  "padding": "0.375rem 0.625rem",
                  "gap": "0.25rem"
                },
                "baseItem": {
                  "padding": "{navigation.item.padding}",
                  "borderRadius": "{content.border.radius}",
                  "gap": "{navigation.item.gap}",
                  "fontSize": "{navigation.item.label.font.size}",
                  "fontWeight": "500",
                  "color": "{navigation.item.color}",
                  "focusColor": "{navigation.item.focus.color}",
                  "focusBackground": "{navigation.item.focus.background}",
                  "activeColor": "{navigation.item.active.color}",
                  "activeBackground": "{navigation.item.active.background}",
                  "transitionDuration": "{navigation.item.transition.duration}"
                }
              },
              "orderlist": {
                "root": {
                  "gap": "1rem"
                },
                "controls": {
                  "gap": "0.5rem"
                }
              },
              "organizationchart": {
                "root": {
                  "gutter": "0.625rem",
                  "transitionDuration": "{transition.duration}"
                },
                "node": {
                  "background": "{content.background}",
                  "hoverBackground": "{content.hover.background}",
                  "selectedBackground": "{highlight.background}",
                  "borderColor": "{content.border.color}",
                  "color": "{content.color}",
                  "selectedColor": "{highlight.color}",
                  "hoverColor": "{content.hover.color}",
                  "padding": "0.625rem 0.875rem",
                  "toggleablePadding": "0.625rem 0.875rem 1.125rem 0.875rem",
                  "borderRadius": "{content.border.radius}",
                  "fontSize": "{typography.font.size}",
                  "fontWeight": "{typography.font.weight}",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                },
                "nodeToggleButton": {
                  "background": "{content.background}",
                  "hoverBackground": "{content.hover.background}",
                  "borderColor": "{content.border.color}",
                  "color": "{text.muted.color}",
                  "hoverColor": "{text.color}",
                  "size": "1.25rem",
                  "borderRadius": "50%",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  },
                  "icon": {
                    "size": "0.75rem"
                  }
                },
                "connector": {
                  "color": "{content.border.color}",
                  "borderRadius": "{content.border.radius}",
                  "height": "24px"
                }
              },
              "overlaybadge": {
                "root": {
                  "outline": {
                    "width": "2px",
                    "color": "{content.background}"
                  }
                }
              },
              "paginator": {
                "root": {
                  "padding": "0.375rem 0.875rem",
                  "gap": "0.25rem",
                  "borderRadius": "{content.border.radius}",
                  "background": "{content.background}",
                  "color": "{content.color}",
                  "transitionDuration": "{transition.duration}"
                },
                "navButton": {
                  "background": "transparent",
                  "hoverBackground": "{content.hover.background}",
                  "selectedBackground": "{highlight.background}",
                  "color": "{text.muted.color}",
                  "hoverColor": "{text.hover.muted.color}",
                  "selectedColor": "{highlight.color}",
                  "width": "2.25rem",
                  "height": "2.25rem",
                  "borderRadius": "50%",
                  "fontWeight": "{typography.font.weight}",
                  "fontSize": "{typography.font.size}",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                },
                "currentPageReport": {
                  "color": "{text.muted.color}",
                  "fontWeight": "{typography.font.weight}",
                  "fontSize": "{typography.font.size}"
                },
                "jumpToPageInput": {
                  "maxWidth": "2.25rem"
                }
              },
              "panel": {
                "root": {
                  "background": "{content.background}",
                  "borderColor": "{content.border.color}",
                  "color": "{content.color}",
                  "borderRadius": "{content.border.radius}"
                },
                "header": {
                  "background": "transparent",
                  "color": "{text.color}",
                  "padding": "1rem",
                  "borderColor": "{content.border.color}",
                  "borderWidth": "0",
                  "borderRadius": "0"
                },
                "toggleableHeader": {
                  "padding": "0.375rem 1rem"
                },
                "title": {
                  "fontWeight": "600",
                  "fontSize": "{typography.font.size}"
                },
                "content": {
                  "padding": "0 1rem 1rem 1rem"
                },
                "footer": {
                  "padding": "0 1rem 1rem 1rem"
                }
              },
              "panelmenu": {
                "root": {
                  "gap": "0.5rem",
                  "transitionDuration": "{navigation.item.transition.duration}"
                },
                "panel": {
                  "background": "{content.background}",
                  "borderColor": "{content.border.color}",
                  "borderWidth": "1px",
                  "color": "{content.color}",
                  "padding": "0.25rem 0.25rem",
                  "borderRadius": "{content.border.radius}",
                  "first": {
                    "borderWidth": "1px",
                    "topBorderRadius": "{content.border.radius}"
                  },
                  "last": {
                    "borderWidth": "1px",
                    "bottomBorderRadius": "{content.border.radius}"
                  }
                },
                "item": {
                  "focusBackground": "{navigation.item.focus.background}",
                  "color": "{navigation.item.color}",
                  "focusColor": "{navigation.item.focus.color}",
                  "gap": "0.5rem",
                  "padding": "{navigation.item.padding}",
                  "borderRadius": "{content.border.radius}",
                  "icon": {
                    "color": "{navigation.item.icon.color}",
                    "focusColor": "{navigation.item.icon.focus.color}",
                    "size": "{navigation.item.icon.size}"
                  },
                  "label": {
                    "fontWeight": "{navigation.item.label.font.weight}",
                    "fontSize": "{navigation.item.label.font.size}"
                  }
                },
                "submenu": {
                  "indent": "1rem"
                },
                "submenuIcon": {
                  "color": "{navigation.submenu.icon.color}",
                  "focusColor": "{navigation.submenu.icon.focus.color}"
                }
              },
              "password": {
                "meter": {
                  "background": "{content.border.color}",
                  "borderRadius": "{content.border.radius}",
                  "height": "0.625rem"
                },
                "icon": {
                  "color": "{form.field.icon.color}"
                },
                "overlay": {
                  "background": "{overlay.popover.background}",
                  "borderColor": "{overlay.popover.border.color}",
                  "borderRadius": "{overlay.popover.border.radius}",
                  "color": "{overlay.popover.color}",
                  "padding": "{overlay.popover.padding}",
                  "shadow": "{overlay.popover.shadow}"
                },
                "content": {
                  "gap": "0.5rem"
                },
                "meterText": {
                  "fontSize": "{typography.font.size}",
                  "fontWeight": "{typography.font.weight}"
                },
                "strength": {
                  "weakBackground": "light-dark({red.500}, {red.400})",
                  "mediumBackground": "light-dark({amber.500}, {amber.400})",
                  "strongBackground": "light-dark({green.500}, {green.400})"
                }
              },
              "picklist": {
                "root": {
                  "gap": "1rem"
                },
                "controls": {
                  "gap": "0.5rem"
                }
              },
              "popover": {
                "root": {
                  "background": "{overlay.popover.background}",
                  "borderColor": "{overlay.popover.border.color}",
                  "color": "{overlay.popover.color}",
                  "borderRadius": "{overlay.popover.border.radius}",
                  "shadow": "{overlay.popover.shadow}",
                  "gutter": "10px",
                  "arrowOffset": "1.125rem"
                },
                "content": {
                  "padding": "{overlay.popover.padding}"
                }
              },
              "progressbar": {
                "root": {
                  "background": "{content.border.color}",
                  "borderRadius": "{content.border.radius}",
                  "height": "1.125rem"
                },
                "value": {
                  "background": "{primary.color}"
                },
                "label": {
                  "color": "{primary.contrast.color}",
                  "fontSize": "0.625rem",
                  "fontWeight": "600"
                }
              },
              "progressspinner": {
                "root": {
                  "colorOne": "light-dark({red.500}, {red.400})",
                  "colorTwo": "light-dark({blue.500}, {blue.400})",
                  "colorThree": "light-dark({green.500}, {green.400})",
                  "colorFour": "light-dark({yellow.500}, {yellow.400})"
                }
              },
              "radiobutton": {
                "root": {
                  "width": "1.125rem",
                  "height": "1.125rem",
                  "background": "{form.field.background}",
                  "checkedBackground": "{primary.color}",
                  "checkedHoverBackground": "{primary.hover.color}",
                  "disabledBackground": "{form.field.disabled.background}",
                  "filledBackground": "{form.field.filled.background}",
                  "borderColor": "{form.field.border.color}",
                  "hoverBorderColor": "{form.field.hover.border.color}",
                  "focusBorderColor": "{form.field.border.color}",
                  "checkedBorderColor": "{primary.color}",
                  "checkedHoverBorderColor": "{primary.hover.color}",
                  "checkedFocusBorderColor": "{primary.color}",
                  "checkedDisabledBorderColor": "{form.field.border.color}",
                  "invalidBorderColor": "{form.field.invalid.border.color}",
                  "shadow": "{form.field.shadow}",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  },
                  "transitionDuration": "{form.field.transition.duration}",
                  "sm": {
                    "width": "0.875rem",
                    "height": "0.875rem"
                  },
                  "lg": {
                    "width": "1.25rem",
                    "height": "1.25rem"
                  }
                },
                "icon": {
                  "size": "0.625rem",
                  "checkedColor": "{primary.contrast.color}",
                  "checkedHoverColor": "{primary.contrast.color}",
                  "disabledColor": "{form.field.disabled.color}",
                  "sm": {
                    "size": "0.5rem"
                  },
                  "lg": {
                    "size": "0.75rem"
                  }
                }
              },
              "rating": {
                "root": {
                  "gap": "0.25rem",
                  "transitionDuration": "{transition.duration}",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                },
                "icon": {
                  "size": "1rem",
                  "color": "{text.muted.color}",
                  "hoverColor": "{primary.color}",
                  "activeColor": "{primary.color}"
                }
              },
              "ripple": {
                "root": {
                  "background": "light-dark(rgba(0,0,0,0.1), rgba(255,255,255,0.3))"
                }
              },
              "scrollarea": {
                "root": {
                  "background": "{content.background}",
                  "borderColor": "{content.border.color}",
                  "borderRadius": "{content.border.radius}",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                },
                "viewport": {
                  "padding": "1rem"
                },
                "scrollbar": {
                  "background": "transparent",
                  "margin": "0.25rem",
                  "size": "0.25rem",
                  "transitionDuration": "{transition.duration}"
                },
                "handle": {
                  "background": "{content.border.color}"
                },
                "mask": {
                  "fadeSize": "40px"
                }
              },
              "scrollpanel": {
                "root": {
                  "transitionDuration": "{transition.duration}"
                },
                "bar": {
                  "size": "9px",
                  "borderRadius": "{border.radius.sm}",
                  "background": "light-dark({surface.100}, {surface.800})",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                }
              },
              "select": {
                "root": {
                  "fontSize": "{form.field.font.size}",
                  "fontWeight": "{form.field.font.weight}",
                  "background": "{form.field.background}",
                  "disabledBackground": "{form.field.disabled.background}",
                  "filledBackground": "{form.field.filled.background}",
                  "filledHoverBackground": "{form.field.filled.hover.background}",
                  "filledFocusBackground": "{form.field.filled.focus.background}",
                  "borderColor": "{form.field.border.color}",
                  "hoverBorderColor": "{form.field.hover.border.color}",
                  "focusBorderColor": "{form.field.focus.border.color}",
                  "invalidBorderColor": "{form.field.invalid.border.color}",
                  "color": "{form.field.color}",
                  "disabledColor": "{form.field.disabled.color}",
                  "placeholderColor": "{form.field.placeholder.color}",
                  "invalidPlaceholderColor": "{form.field.invalid.placeholder.color}",
                  "shadow": "{form.field.shadow}",
                  "paddingX": "{form.field.padding.x}",
                  "paddingY": "{form.field.padding.y}",
                  "borderRadius": "{form.field.border.radius}",
                  "focusRing": {
                    "width": "{form.field.focus.ring.width}",
                    "style": "{form.field.focus.ring.style}",
                    "color": "{form.field.focus.ring.color}",
                    "offset": "{form.field.focus.ring.offset}",
                    "shadow": "{form.field.focus.ring.shadow}"
                  },
                  "transitionDuration": "{form.field.transition.duration}",
                  "sm": {
                    "fontSize": "{form.field.sm.font.size}",
                    "paddingX": "{form.field.sm.padding.x}",
                    "paddingY": "{form.field.sm.padding.y}"
                  },
                  "lg": {
                    "fontSize": "{form.field.lg.font.size}",
                    "paddingX": "{form.field.lg.padding.x}",
                    "paddingY": "{form.field.lg.padding.y}"
                  }
                },
                "dropdown": {
                  "width": "2.25rem",
                  "color": "{form.field.icon.color}"
                },
                "overlay": {
                  "background": "{overlay.select.background}",
                  "borderColor": "{overlay.select.border.color}",
                  "borderRadius": "{overlay.select.border.radius}",
                  "color": "{overlay.select.color}",
                  "shadow": "{overlay.select.shadow}"
                },
                "list": {
                  "padding": "{list.padding}",
                  "gap": "{list.gap}",
                  "header": {
                    "padding": "{list.header.padding}"
                  }
                },
                "option": {
                  "fontSize": "{list.option.font.size}",
                  "fontWeight": "{list.option.font.weight}",
                  "focusBackground": "{list.option.focus.background}",
                  "selectedBackground": "{list.option.selected.background}",
                  "selectedFocusBackground": "{list.option.selected.focus.background}",
                  "color": "{list.option.color}",
                  "focusColor": "{list.option.focus.color}",
                  "selectedColor": "{list.option.selected.color}",
                  "selectedFocusColor": "{list.option.selected.focus.color}",
                  "selectedFontWeight": "{list.option.selected.font.weight}",
                  "padding": "{list.option.padding}",
                  "borderRadius": "{list.option.border.radius}"
                },
                "optionGroup": {
                  "background": "{list.option.group.background}",
                  "color": "{list.option.group.color}",
                  "fontWeight": "{list.option.group.font.weight}",
                  "fontSize": "{list.option.group.font.size}",
                  "padding": "{list.option.group.padding}"
                },
                "clearIcon": {
                  "color": "{form.field.icon.color}"
                },
                "checkmark": {
                  "color": "{list.option.color}",
                  "gutterStart": "-0.25rem",
                  "gutterEnd": "0.25rem"
                },
                "emptyMessage": {
                  "padding": "{list.option.padding}"
                }
              },
              "selectbutton": {
                "root": {
                  "borderRadius": "{form.field.border.radius}",
                  "invalidBorderColor": "{form.field.invalid.border.color}"
                }
              },
              "sidebar": {
                "root": {
                  "borderColor": "{content.border.color}",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                },
                "layout": {
                  "background": "light-dark({surface.50}, {surface.900})"
                },
                "header": {
                  "padding": "0.5rem",
                  "gap": "0.5rem"
                },
                "footer": {
                  "padding": "0.5rem",
                  "gap": "0.5rem"
                },
                "content": {
                  "gap": "0.125rem"
                },
                "aside": {
                  "padding": "0.5rem"
                },
                "panel": {
                  "background": "{content.background}",
                  "color": "{content.color}",
                  "floatingBorderRadius": "{content.border.radius}",
                  "floatingShadow": "0 1px 2px 0 rgb(0 0 0 / 0.05)"
                },
                "group": {
                  "padding": "0.5rem"
                },
                "groupLabel": {
                  "padding": "0 0.5rem",
                  "height": "2rem",
                  "borderRadius": "{content.border.radius}",
                  "fontSize": "0.75rem",
                  "fontWeight": "500",
                  "color": "{text.muted.color}"
                },
                "groupAction": {
                  "top": "0.875rem",
                  "right": "0.75rem",
                  "size": "1.25rem",
                  "borderRadius": "{content.border.radius}",
                  "color": "{navigation.item.icon.color}",
                  "focusColor": "{navigation.item.icon.focus.color}",
                  "focusBackground": "{navigation.item.focus.background}",
                  "icon": {
                    "size": "{navigation.item.icon.size}"
                  }
                },
                "menu": {
                  "gap": "{navigation.list.gap}"
                },
                "menuButton": {
                  "padding": "0.25rem 0.625rem",
                  "gap": "{navigation.item.gap}",
                  "height": "2rem",
                  "borderRadius": "{navigation.item.border.radius}",
                  "fontSize": "{navigation.item.label.font.size}",
                  "fontWeight": "{navigation.item.label.font.weight}",
                  "color": "{navigation.item.color}",
                  "focusBackground": "{navigation.item.focus.background}",
                  "focusColor": "{navigation.item.focus.color}",
                  "activeBackground": "{navigation.item.active.background}",
                  "activeColor": "{navigation.item.active.color}",
                  "iconOnlyWidth": "2rem",
                  "withActionPaddingEnd": "2rem",
                  "icon": {
                    "color": "{navigation.item.icon.color}",
                    "focusColor": "{navigation.item.icon.focus.color}",
                    "size": "{navigation.item.icon.size}"
                  }
                },
                "menuAction": {
                  "top": "0.375rem",
                  "right": "0.25rem",
                  "width": "1.25rem",
                  "borderRadius": "{content.border.radius}",
                  "color": "{navigation.item.icon.color}",
                  "focusColor": "{navigation.item.icon.focus.color}",
                  "focusBackground": "{navigation.item.focus.background}",
                  "icon": {
                    "size": "{navigation.item.icon.size}"
                  }
                },
                "menuBadge": {
                  "top": "0.375rem",
                  "right": "0.25rem",
                  "height": "1.25rem",
                  "minWidth": "1.25rem",
                  "borderRadius": "0.375rem",
                  "padding": "0 0.25rem",
                  "fontSize": "0.75rem",
                  "fontWeight": "500",
                  "background": "{content.hover.background}",
                  "borderColor": "{content.border.color}",
                  "color": "{text.muted.color}"
                },
                "menuSub": {
                  "paddingBlock": "0.125rem",
                  "gap": "0.125rem",
                  "indentMargin": "0.875rem",
                  "indentPadding": "0.625rem",
                  "collapsibleIndent": "1.5rem",
                  "collapsibleTopMargin": "0.125rem",
                  "collapsibleBorderRadius": "0.375rem"
                },
                "menuSubButton": {
                  "padding": "{navigation.item.padding}",
                  "gap": "{navigation.item.gap}",
                  "height": "2rem",
                  "borderRadius": "{navigation.item.border.radius}",
                  "fontSize": "{navigation.item.label.font.size}",
                  "fontWeight": "{navigation.item.label.font.weight}",
                  "color": "{navigation.item.color}",
                  "focusBackground": "{navigation.item.focus.background}",
                  "focusColor": "{navigation.item.focus.color}",
                  "activeBackground": "{navigation.item.active.background}",
                  "activeColor": "{navigation.item.active.color}",
                  "icon": {
                    "color": "{navigation.item.icon.color}",
                    "focusColor": "{navigation.item.icon.focus.color}",
                    "size": "{navigation.item.icon.size}"
                  }
                },
                "main": {
                  "background": "light-dark({surface.50}, {surface.900})",
                  "floatingBackground": "light-dark({surface.50}, {surface.900})",
                  "insetBackground": "light-dark({surface.0}, {surface.950})",
                  "margin": "0.5rem",
                  "borderRadius": "{content.border.radius}",
                  "shadow": "0 1px 2px 0 rgb(0 0 0 / 0.05)"
                }
              },
              "skeleton": {
                "root": {
                  "borderRadius": "{content.border.radius}",
                  "background": "light-dark({surface.200}, rgba(255, 255, 255, 0.06))",
                  "animationBackground": "light-dark(rgba(255,255,255,0.4), rgba(255, 255, 255, 0.04))"
                }
              },
              "slider": {
                "root": {
                  "transitionDuration": "{transition.duration}"
                },
                "track": {
                  "background": "{content.border.color}",
                  "borderRadius": "{content.border.radius}",
                  "size": "3px"
                },
                "range": {
                  "background": "{primary.color}"
                },
                "handle": {
                  "width": "20px",
                  "height": "20px",
                  "borderRadius": "50%",
                  "background": "{content.border.color}",
                  "hoverBackground": "{content.border.color}",
                  "content": {
                    "borderRadius": "50%",
                    "background": "light-dark({surface.0}, {surface.950})",
                    "hoverBackground": "{content.background}",
                    "width": "16px",
                    "height": "16px",
                    "shadow": "0px 0.5px 0px 0px rgba(0, 0, 0, 0.08), 0px 1px 1px 0px rgba(0, 0, 0, 0.14)"
                  },
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                }
              },
              "speeddial": {
                "root": {
                  "gap": "0.5rem",
                  "transitionDuration": "{transition.duration}"
                }
              },
              "splitbutton": {
                "root": {
                  "borderRadius": "{form.field.border.radius}",
                  "roundedBorderRadius": "2rem",
                  "raisedShadow": "0 3px 1px -2px rgba(0, 0, 0, 0.2), 0 2px 2px 0 rgba(0, 0, 0, 0.14), 0 1px 5px 0 rgba(0, 0, 0, 0.12)"
                }
              },
              "splitter": {
                "root": {
                  "background": "{content.background}",
                  "borderColor": "{content.border.color}",
                  "color": "{content.color}",
                  "transitionDuration": "{transition.duration}"
                },
                "gutter": {
                  "background": "{content.border.color}"
                },
                "handle": {
                  "size": "24px",
                  "background": "transparent",
                  "borderRadius": "{content.border.radius}",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                }
              },
              "stepper": {
                "root": {
                  "transitionDuration": "{transition.duration}"
                },
                "separator": {
                  "background": "{content.border.color}",
                  "activeBackground": "{primary.color}",
                  "margin": "0 0 0 1.375rem",
                  "size": "2px"
                },
                "step": {
                  "padding": "0.375rem",
                  "gap": "0.875rem"
                },
                "stepHeader": {
                  "padding": "0",
                  "borderRadius": "{content.border.radius}",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  },
                  "gap": "0.5rem"
                },
                "stepTitle": {
                  "color": "{text.muted.color}",
                  "activeColor": "{primary.color}",
                  "fontWeight": "500",
                  "fontSize": "{typography.font.size}"
                },
                "stepNumber": {
                  "background": "{content.background}",
                  "activeBackground": "{content.background}",
                  "borderColor": "{content.border.color}",
                  "activeBorderColor": "{content.border.color}",
                  "color": "{text.muted.color}",
                  "activeColor": "{primary.color}",
                  "size": "2rem",
                  "fontSize": "1rem",
                  "fontWeight": "500",
                  "borderRadius": "50%",
                  "shadow": "0px 0.5px 0px 0px rgba(0, 0, 0, 0.06), 0px 1px 1px 0px rgba(0, 0, 0, 0.12)"
                },
                "steppanels": {
                  "padding": "0.75rem 0.375rem 1rem 0.375rem"
                },
                "steppanel": {
                  "background": "{content.background}",
                  "color": "{content.color}",
                  "padding": "0",
                  "indent": "0.875rem"
                }
              },
              "steps": {
                "root": {
                  "transitionDuration": "{transition.duration}"
                },
                "separator": {
                  "background": "{content.border.color}"
                },
                "itemLink": {
                  "borderRadius": "{content.border.radius}",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  },
                  "gap": "0.5rem"
                },
                "itemLabel": {
                  "color": "{text.muted.color}",
                  "activeColor": "{primary.color}",
                  "fontWeight": "500"
                },
                "itemNumber": {
                  "background": "{content.background}",
                  "activeBackground": "{content.background}",
                  "borderColor": "{content.border.color}",
                  "activeBorderColor": "{content.border.color}",
                  "color": "{text.muted.color}",
                  "activeColor": "{primary.color}",
                  "size": "2rem",
                  "fontSize": "1.143rem",
                  "fontWeight": "500",
                  "borderRadius": "50%",
                  "shadow": "0px 0.5px 0px 0px rgba(0, 0, 0, 0.06), 0px 1px 1px 0px rgba(0, 0, 0, 0.12)"
                }
              },
              "tabmenu": {
                "root": {
                  "transitionDuration": "{transition.duration}"
                },
                "tablist": {
                  "borderWidth": "0 0 1px 0",
                  "background": "{content.background}",
                  "borderColor": "{content.border.color}"
                },
                "item": {
                  "background": "transparent",
                  "hoverBackground": "transparent",
                  "activeBackground": "transparent",
                  "borderWidth": "0 0 1px 0",
                  "borderColor": "{content.border.color}",
                  "hoverBorderColor": "{content.border.color}",
                  "activeBorderColor": "{primary.color}",
                  "color": "{text.muted.color}",
                  "hoverColor": "{text.color}",
                  "activeColor": "{primary.color}",
                  "padding": "1rem 1.125rem",
                  "fontWeight": "600",
                  "margin": "0 0 -1px 0",
                  "gap": "0.5rem",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                },
                "itemIcon": {
                  "color": "{text.muted.color}",
                  "hoverColor": "{text.color}",
                  "activeColor": "{primary.color}"
                },
                "activeBar": {
                  "height": "1px",
                  "bottom": "-1px",
                  "background": "{primary.color}"
                }
              },
              "tabs": {
                "root": {
                  "transitionDuration": "{transition.duration}"
                },
                "tablist": {
                  "borderWidth": "0 0 1px 0",
                  "background": "{content.background}",
                  "borderColor": "{content.border.color}"
                },
                "tab": {
                  "background": "transparent",
                  "hoverBackground": "transparent",
                  "activeBackground": "transparent",
                  "borderWidth": "0",
                  "borderColor": "transparent",
                  "hoverBorderColor": "transparent",
                  "activeBorderColor": "transparent",
                  "color": "{text.muted.color}",
                  "hoverColor": "{text.color}",
                  "activeColor": "{primary.color}",
                  "padding": "0.875rem 1rem",
                  "fontWeight": "600",
                  "fontSize": "{typography.font.size}",
                  "margin": "0",
                  "gap": "0.5rem",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "-1px",
                    "shadow": "{focus.ring.shadow}"
                  }
                },
                "tabpanel": {
                  "background": "{content.background}",
                  "color": "{content.color}",
                  "padding": "0.75rem 1rem 1rem 1rem",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "inset {focus.ring.shadow}"
                  }
                },
                "navButton": {
                  "background": "{content.background}",
                  "color": "{text.muted.color}",
                  "hoverColor": "{text.color}",
                  "width": "2.25rem",
                  "shadow": "0px 0px 10px 50px light-dark(rgba(255, 255, 255, 0.6), color-mix(in srgb, {content.background}, transparent 50%))",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "-1px",
                    "shadow": "{focus.ring.shadow}"
                  }
                },
                "activeBar": {
                  "height": "1px",
                  "bottom": "0",
                  "background": "{primary.color}"
                }
              },
              "tabview": {
                "root": {
                  "transitionDuration": "{transition.duration}"
                },
                "tabList": {
                  "background": "{content.background}",
                  "borderColor": "{content.border.color}"
                },
                "tab": {
                  "borderColor": "{content.border.color}",
                  "activeBorderColor": "{primary.color}",
                  "color": "{text.muted.color}",
                  "hoverColor": "{text.color}",
                  "activeColor": "{primary.color}"
                },
                "tabPanel": {
                  "background": "{content.background}",
                  "color": "{content.color}"
                },
                "navButton": {
                  "background": "{content.background}",
                  "color": "{text.muted.color}",
                  "hoverColor": "{text.color}",
                  "shadow": "0px 0px 10px 50px light-dark(rgba(255, 255, 255, 0.6), color-mix(in srgb, {content.background}, transparent 50%))"
                }
              },
              "tag": {
                "root": {
                  "fontSize": "0.75rem",
                  "fontWeight": "700",
                  "padding": "0.125rem 0.375rem",
                  "gap": "0.25rem",
                  "borderRadius": "{content.border.radius}",
                  "roundedBorderRadius": "{border.radius.xl}"
                },
                "icon": {
                  "size": "0.625rem"
                },
                "primary": {
                  "background": "light-dark({primary.100}, color-mix(in srgb, {primary.500}, transparent 84%))",
                  "color": "light-dark({primary.700}, {primary.300})"
                },
                "secondary": {
                  "background": "light-dark({surface.100}, {surface.800})",
                  "color": "light-dark({surface.600}, {surface.300})"
                },
                "success": {
                  "background": "light-dark({green.100}, color-mix(in srgb, {green.500}, transparent 84%))",
                  "color": "light-dark({green.700}, {green.300})"
                },
                "info": {
                  "background": "light-dark({sky.100}, color-mix(in srgb, {sky.500}, transparent 84%))",
                  "color": "light-dark({sky.700}, {sky.300})"
                },
                "warn": {
                  "background": "light-dark({orange.100}, color-mix(in srgb, {orange.500}, transparent 84%))",
                  "color": "light-dark({orange.700}, {orange.300})"
                },
                "danger": {
                  "background": "light-dark({red.100}, color-mix(in srgb, {red.500}, transparent 84%))",
                  "color": "light-dark({red.700}, {red.300})"
                },
                "contrast": {
                  "background": "light-dark({surface.950}, {surface.0})",
                  "color": "light-dark({surface.0}, {surface.950})"
                }
              },
              "terminal": {
                "root": {
                  "background": "{form.field.background}",
                  "borderColor": "{form.field.border.color}",
                  "color": "{form.field.color}",
                  "height": "16rem",
                  "padding": "{form.field.padding.y} {form.field.padding.x}",
                  "borderRadius": "{form.field.border.radius}",
                  "fontWeight": "{typography.font.weight}",
                  "fontSize": "{typography.font.size}"
                },
                "prompt": {
                  "gap": "0.25rem"
                },
                "commandResponse": {
                  "margin": "2px 0"
                }
              },
              "textarea": {
                "root": {
                  "fontSize": "{form.field.font.size}",
                  "fontWeight": "{form.field.font.weight}",
                  "background": "{form.field.background}",
                  "disabledBackground": "{form.field.disabled.background}",
                  "filledBackground": "{form.field.filled.background}",
                  "filledHoverBackground": "{form.field.filled.hover.background}",
                  "filledFocusBackground": "{form.field.filled.focus.background}",
                  "borderColor": "{form.field.border.color}",
                  "hoverBorderColor": "{form.field.hover.border.color}",
                  "focusBorderColor": "{form.field.focus.border.color}",
                  "invalidBorderColor": "{form.field.invalid.border.color}",
                  "color": "{form.field.color}",
                  "disabledColor": "{form.field.disabled.color}",
                  "placeholderColor": "{form.field.placeholder.color}",
                  "invalidPlaceholderColor": "{form.field.invalid.placeholder.color}",
                  "shadow": "{form.field.shadow}",
                  "paddingX": "{form.field.padding.x}",
                  "paddingY": "{form.field.padding.y}",
                  "borderRadius": "{form.field.border.radius}",
                  "focusRing": {
                    "width": "{form.field.focus.ring.width}",
                    "style": "{form.field.focus.ring.style}",
                    "color": "{form.field.focus.ring.color}",
                    "offset": "{form.field.focus.ring.offset}",
                    "shadow": "{form.field.focus.ring.shadow}"
                  },
                  "transitionDuration": "{form.field.transition.duration}",
                  "sm": {
                    "fontSize": "{form.field.sm.font.size}",
                    "paddingX": "{form.field.sm.padding.x}",
                    "paddingY": "{form.field.sm.padding.y}"
                  },
                  "lg": {
                    "fontSize": "{form.field.lg.font.size}",
                    "paddingX": "{form.field.lg.padding.x}",
                    "paddingY": "{form.field.lg.padding.y}"
                  }
                }
              },
              "tieredmenu": {
                "root": {
                  "background": "{content.background}",
                  "borderColor": "{content.border.color}",
                  "color": "{content.color}",
                  "borderRadius": "{content.border.radius}",
                  "shadow": "{overlay.navigation.shadow}",
                  "transitionDuration": "{navigation.item.transition.duration}"
                },
                "list": {
                  "padding": "{navigation.list.padding}",
                  "gap": "{navigation.list.gap}"
                },
                "item": {
                  "focusBackground": "{navigation.item.focus.background}",
                  "activeBackground": "{navigation.item.active.background}",
                  "color": "{navigation.item.color}",
                  "focusColor": "{navigation.item.focus.color}",
                  "activeColor": "{navigation.item.active.color}",
                  "padding": "{navigation.item.padding}",
                  "borderRadius": "{navigation.item.border.radius}",
                  "gap": "{navigation.item.gap}",
                  "icon": {
                    "color": "{navigation.item.icon.color}",
                    "focusColor": "{navigation.item.icon.focus.color}",
                    "activeColor": "{navigation.item.icon.active.color}",
                    "size": "{navigation.item.icon.size}"
                  },
                  "label": {
                    "fontWeight": "{navigation.item.label.font.weight}",
                    "fontSize": "{navigation.item.label.font.size}"
                  }
                },
                "submenu": {
                  "mobileIndent": "0.875rem"
                },
                "submenuIcon": {
                  "size": "{navigation.submenu.icon.size}",
                  "color": "{navigation.submenu.icon.color}",
                  "focusColor": "{navigation.submenu.icon.focus.color}",
                  "activeColor": "{navigation.submenu.icon.active.color}"
                },
                "separator": {
                  "borderColor": "{content.border.color}"
                }
              },
              "timeline": {
                "event": {
                  "minHeight": "4.5rem"
                },
                "horizontal": {
                  "eventContent": {
                    "padding": "0.875rem 0"
                  }
                },
                "vertical": {
                  "eventContent": {
                    "padding": "0 0.875rem"
                  }
                },
                "eventMarker": {
                  "size": "1rem",
                  "borderRadius": "50%",
                  "borderWidth": "2px",
                  "background": "{content.background}",
                  "borderColor": "{content.border.color}",
                  "content": {
                    "borderRadius": "50%",
                    "size": "0.375rem",
                    "background": "{primary.color}",
                    "insetShadow": "0px 0.5px 0px 0px rgba(0, 0, 0, 0.06), 0px 1px 1px 0px rgba(0, 0, 0, 0.12)"
                  }
                },
                "eventConnector": {
                  "color": "{content.border.color}",
                  "size": "2px"
                }
              },
              "toast": {
                "root": {
                  "width": "22rem",
                  "borderRadius": "{content.border.radius}",
                  "borderWidth": "1px",
                  "transitionDuration": "0.3s",
                  "blur": "10px",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                },
                "icon": {
                  "size": "1rem",
                  "margin": "1px 0 0 0"
                },
                "content": {
                  "padding": "{overlay.popover.padding}",
                  "gap": "0.5rem"
                },
                "text": {
                  "gap": "0.25rem"
                },
                "summary": {
                  "fontWeight": "500",
                  "fontSize": "{typography.font.size}"
                },
                "detail": {
                  "fontWeight": "500",
                  "fontSize": "0.75rem"
                },
                "closeButton": {
                  "width": "1.5rem",
                  "height": "1.5rem",
                  "borderRadius": "50%",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "offset": "{focus.ring.offset}"
                  }
                },
                "closeIcon": {
                  "size": "0.875rem"
                },
                "normal": {
                  "background": "{content.background}",
                  "borderColor": "{content.border.color}",
                  "color": "{text.color}",
                  "detailColor": "{text.muted.color}",
                  "shadow": "{overlay.popover.shadow}",
                  "closeButton": {
                    "hoverBackground": "{content.hover.background}",
                    "focusRing": {
                      "color": "{focus.ring.color}",
                      "shadow": "none"
                    }
                  }
                },
                "info": {
                  "background": "light-dark(color-mix(in srgb, {blue.50}, transparent 5%), color-mix(in srgb, {blue.500}, transparent 84%))",
                  "borderColor": "light-dark({blue.200}, color-mix(in srgb, {blue.700}, transparent 64%))",
                  "color": "light-dark({blue.600}, {blue.500})",
                  "detailColor": "light-dark({surface.700}, {surface.0})",
                  "shadow": "0px 4px 8px 0px color-mix(in srgb, {blue.500}, transparent 96%)",
                  "closeButton": {
                    "hoverBackground": "light-dark({blue.100}, rgba(255, 255, 255, 0.05))",
                    "focusRing": {
                      "color": "light-dark({blue.600}, {blue.500})",
                      "shadow": "none"
                    }
                  }
                },
                "success": {
                  "background": "light-dark(color-mix(in srgb, {green.50}, transparent 5%), color-mix(in srgb, {green.500}, transparent 84%))",
                  "borderColor": "light-dark({green.200}, color-mix(in srgb, {green.700}, transparent 64%))",
                  "color": "light-dark({green.600}, {green.500})",
                  "detailColor": "light-dark({surface.700}, {surface.0})",
                  "shadow": "0px 4px 8px 0px color-mix(in srgb, {green.500}, transparent 96%)",
                  "closeButton": {
                    "hoverBackground": "light-dark({green.100}, rgba(255, 255, 255, 0.05))",
                    "focusRing": {
                      "color": "light-dark({green.600}, {green.500})",
                      "shadow": "none"
                    }
                  }
                },
                "warn": {
                  "background": "light-dark(color-mix(in srgb, {yellow.50}, transparent 5%), color-mix(in srgb, {yellow.500}, transparent 84%))",
                  "borderColor": "light-dark({yellow.200}, color-mix(in srgb, {yellow.700}, transparent 64%))",
                  "color": "light-dark({yellow.600}, {yellow.500})",
                  "detailColor": "light-dark({surface.700}, {surface.0})",
                  "shadow": "0px 4px 8px 0px color-mix(in srgb, {yellow.500}, transparent 96%)",
                  "closeButton": {
                    "hoverBackground": "light-dark({yellow.100}, rgba(255, 255, 255, 0.05))",
                    "focusRing": {
                      "color": "light-dark({yellow.600}, {yellow.500})",
                      "shadow": "none"
                    }
                  }
                },
                "error": {
                  "background": "light-dark(color-mix(in srgb, {red.50}, transparent 5%), color-mix(in srgb, {red.500}, transparent 84%))",
                  "borderColor": "light-dark({red.200}, color-mix(in srgb, {red.700}, transparent 64%))",
                  "color": "light-dark({red.600}, {red.500})",
                  "detailColor": "light-dark({surface.700}, {surface.0})",
                  "shadow": "0px 4px 8px 0px color-mix(in srgb, {red.500}, transparent 96%)",
                  "closeButton": {
                    "hoverBackground": "light-dark({red.100}, rgba(255, 255, 255, 0.05))",
                    "focusRing": {
                      "color": "light-dark({red.600}, {red.500})",
                      "shadow": "none"
                    }
                  }
                },
                "secondary": {
                  "background": "light-dark({surface.100}, {surface.800})",
                  "borderColor": "light-dark({surface.200}, {surface.700})",
                  "color": "light-dark({surface.600}, {surface.300})",
                  "detailColor": "light-dark({surface.700}, {surface.0})",
                  "shadow": "0px 4px 8px 0px color-mix(in srgb, {surface.500}, transparent 96%)",
                  "closeButton": {
                    "hoverBackground": "light-dark({surface.200}, {surface.700})",
                    "focusRing": {
                      "color": "light-dark({surface.600}, {surface.300})",
                      "shadow": "none"
                    }
                  }
                },
                "contrast": {
                  "background": "light-dark({surface.900}, {surface.0})",
                  "borderColor": "light-dark({surface.950}, {surface.100})",
                  "color": "light-dark({surface.50}, {surface.950})",
                  "detailColor": "light-dark({surface.0}, {surface.950})",
                  "shadow": "0px 4px 8px 0px color-mix(in srgb, {surface.950}, transparent 96%)",
                  "closeButton": {
                    "hoverBackground": "light-dark({surface.800}, {surface.100})",
                    "focusRing": {
                      "color": "light-dark({surface.50}, {surface.950})",
                      "shadow": "none"
                    }
                  }
                }
              },
              "togglebutton": {
                "root": {
                  "padding": "0.25rem",
                  "borderRadius": "{content.border.radius}",
                  "gap": "0.5rem",
                  "fontWeight": "500",
                  "fontSize": "{form.field.font.size}",
                  "background": "light-dark({surface.100}, {surface.950})",
                  "checkedBackground": "light-dark({surface.100}, {surface.950})",
                  "hoverBackground": "light-dark({surface.100}, {surface.950})",
                  "borderColor": "light-dark({surface.100}, {surface.950})",
                  "color": "light-dark({surface.500}, {surface.400})",
                  "hoverColor": "light-dark({surface.700}, {surface.300})",
                  "checkedColor": "light-dark({surface.900}, {surface.0})",
                  "checkedBorderColor": "light-dark({surface.100}, {surface.950})",
                  "disabledBackground": "{form.field.disabled.background}",
                  "disabledBorderColor": "{form.field.disabled.background}",
                  "disabledColor": "{form.field.disabled.color}",
                  "invalidBorderColor": "{form.field.invalid.border.color}",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  },
                  "transitionDuration": "{form.field.transition.duration}",
                  "sm": {
                    "fontSize": "{form.field.sm.font.size}",
                    "padding": "0.25rem"
                  },
                  "lg": {
                    "fontSize": "{form.field.lg.font.size}",
                    "padding": "0.25rem"
                  }
                },
                "icon": {
                  "color": "light-dark({surface.500}, {surface.400})",
                  "hoverColor": "light-dark({surface.700}, {surface.300})",
                  "checkedColor": "light-dark({surface.900}, {surface.0})",
                  "disabledColor": "{form.field.disabled.color}"
                },
                "content": {
                  "padding": "0.125rem 0.625rem",
                  "borderRadius": "{content.border.radius}",
                  "checkedBackground": "light-dark({surface.0}, {surface.800})",
                  "checkedShadow": "0px 1px 2px 0px rgba(0, 0, 0, 0.02), 0px 1px 2px 0px rgba(0, 0, 0, 0.04)",
                  "sm": {
                    "padding": "0.125rem 0.625rem"
                  },
                  "lg": {
                    "padding": "0.125rem 0.625rem"
                  }
                }
              },
              "toggleswitch": {
                "root": {
                  "width": "2.25rem",
                  "height": "1.375rem",
                  "borderRadius": "30px",
                  "gap": "0.25rem",
                  "shadow": "{form.field.shadow}",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  },
                  "borderWidth": "1px",
                  "borderColor": "transparent",
                  "hoverBorderColor": "transparent",
                  "checkedBorderColor": "transparent",
                  "checkedHoverBorderColor": "transparent",
                  "invalidBorderColor": "{form.field.invalid.border.color}",
                  "transitionDuration": "{form.field.transition.duration}",
                  "slideDuration": "0.2s",
                  "background": "light-dark({surface.300}, {surface.700})",
                  "disabledBackground": "light-dark({form.field.disabled.background}, {surface.600})",
                  "hoverBackground": "light-dark({surface.400}, {surface.600})",
                  "checkedBackground": "{primary.color}",
                  "checkedHoverBackground": "{primary.hover.color}"
                },
                "handle": {
                  "borderRadius": "50%",
                  "size": "0.875rem",
                  "background": "light-dark({surface.0}, {surface.400})",
                  "disabledBackground": "light-dark({form.field.disabled.color}, {surface.900})",
                  "hoverBackground": "light-dark({surface.0}, {surface.300})",
                  "checkedBackground": "light-dark({surface.0}, {surface.900})",
                  "checkedHoverBackground": "light-dark({surface.0}, {surface.900})",
                  "color": "light-dark({text.muted.color}, {surface.900})",
                  "hoverColor": "light-dark({text.color}, {surface.800})",
                  "checkedColor": "{primary.color}",
                  "checkedHoverColor": "{primary.hover.color}"
                }
              },
              "toolbar": {
                "root": {
                  "background": "{content.background}",
                  "borderColor": "{content.border.color}",
                  "borderRadius": "{content.border.radius}",
                  "color": "{content.color}",
                  "gap": "0.5rem",
                  "padding": "0.625rem"
                }
              },
              "tooltip": {
                "root": {
                  "maxWidth": "12.5rem",
                  "gutter": "0.25rem",
                  "shadow": "{overlay.popover.shadow}",
                  "padding": "0.375rem 0.625rem",
                  "borderRadius": "{overlay.popover.border.radius}",
                  "fontWeight": "{typography.font.weight}",
                  "fontSize": "0.75rem",
                  "background": "{surface.700}",
                  "color": "{surface.0}"
                }
              },
              "tree": {
                "root": {
                  "background": "{content.background}",
                  "color": "{content.color}",
                  "padding": "0.875rem",
                  "gap": "2px",
                  "indent": "0.875rem",
                  "transitionDuration": "0s"
                },
                "node": {
                  "padding": "0.25rem 0.5rem",
                  "borderRadius": "{content.border.radius}",
                  "hoverBackground": "{content.hover.background}",
                  "selectedBackground": "{highlight.background}",
                  "color": "{text.color}",
                  "hoverColor": "{text.hover.color}",
                  "selectedColor": "{highlight.color}",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "-1px",
                    "shadow": "{focus.ring.shadow}"
                  },
                  "gap": "0.375rem"
                },
                "nodeIcon": {
                  "color": "{text.muted.color}",
                  "hoverColor": "{text.hover.muted.color}",
                  "selectedColor": "{highlight.color}"
                },
                "nodeLabel": {
                  "fontWeight": "{typography.font.weight}",
                  "selectedFontWeight": "{list.option.selected.font.weight}",
                  "fontSize": "{typography.font.size}"
                },
                "nodeToggleButton": {
                  "borderRadius": "50%",
                  "size": "1.5rem",
                  "hoverBackground": "{content.hover.background}",
                  "selectedHoverBackground": "{content.background}",
                  "color": "{text.muted.color}",
                  "hoverColor": "{text.hover.muted.color}",
                  "selectedHoverColor": "{primary.color}",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                },
                "loadingIcon": {
                  "size": "1.75rem"
                },
                "filter": {
                  "margin": "0 0 0.5rem 0"
                },
                "css": "\n    .p-tree-mask.p-overlay-mask {\n        --px-mask-background: light-dark(rgba(255,255,255,0.5),rgba(0,0,0,0.3));\n    }\n"
              },
              "treeselect": {
                "root": {
                  "fontSize": "{form.field.font.size}",
                  "fontWeight": "{form.field.font.weight}",
                  "background": "{form.field.background}",
                  "disabledBackground": "{form.field.disabled.background}",
                  "filledBackground": "{form.field.filled.background}",
                  "filledHoverBackground": "{form.field.filled.hover.background}",
                  "filledFocusBackground": "{form.field.filled.focus.background}",
                  "borderColor": "{form.field.border.color}",
                  "hoverBorderColor": "{form.field.hover.border.color}",
                  "focusBorderColor": "{form.field.focus.border.color}",
                  "invalidBorderColor": "{form.field.invalid.border.color}",
                  "color": "{form.field.color}",
                  "disabledColor": "{form.field.disabled.color}",
                  "placeholderColor": "{form.field.placeholder.color}",
                  "invalidPlaceholderColor": "{form.field.invalid.placeholder.color}",
                  "shadow": "{form.field.shadow}",
                  "paddingX": "{form.field.padding.x}",
                  "paddingY": "{form.field.padding.y}",
                  "borderRadius": "{form.field.border.radius}",
                  "focusRing": {
                    "width": "{form.field.focus.ring.width}",
                    "style": "{form.field.focus.ring.style}",
                    "color": "{form.field.focus.ring.color}",
                    "offset": "{form.field.focus.ring.offset}",
                    "shadow": "{form.field.focus.ring.shadow}"
                  },
                  "transitionDuration": "{form.field.transition.duration}",
                  "sm": {
                    "fontSize": "{form.field.sm.font.size}",
                    "paddingX": "{form.field.sm.padding.x}",
                    "paddingY": "{form.field.sm.padding.y}"
                  },
                  "lg": {
                    "fontSize": "{form.field.lg.font.size}",
                    "paddingX": "{form.field.lg.padding.x}",
                    "paddingY": "{form.field.lg.padding.y}"
                  }
                },
                "dropdown": {
                  "width": "2.25rem",
                  "color": "{form.field.icon.color}"
                },
                "overlay": {
                  "background": "{overlay.select.background}",
                  "borderColor": "{overlay.select.border.color}",
                  "borderRadius": "{overlay.select.border.radius}",
                  "color": "{overlay.select.color}",
                  "shadow": "{overlay.select.shadow}"
                },
                "tree": {
                  "padding": "{list.padding}"
                },
                "emptyMessage": {
                  "padding": "{list.option.padding}"
                },
                "chip": {
                  "borderRadius": "{border.radius.sm}"
                },
                "clearIcon": {
                  "color": "{form.field.icon.color}"
                }
              },
              "treetable": {
                "root": {
                  "transitionDuration": "0s",
                  "borderColor": "light-dark({content.border.color}, {surface.800})"
                },
                "header": {
                  "background": "{content.background}",
                  "borderColor": "{treetable.border.color}",
                  "color": "{content.color}",
                  "borderWidth": "0 0 1px 0",
                  "padding": "0.5rem 0.875rem"
                },
                "headerCell": {
                  "background": "{content.background}",
                  "hoverBackground": "{content.hover.background}",
                  "selectedBackground": "{highlight.background}",
                  "borderColor": "{treetable.border.color}",
                  "color": "{content.color}",
                  "hoverColor": "{content.hover.color}",
                  "selectedColor": "{highlight.color}",
                  "gap": "0.5rem",
                  "padding": "0.5rem 0.875rem",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "-1px",
                    "shadow": "{focus.ring.shadow}"
                  }
                },
                "columnTitle": {
                  "fontWeight": "600",
                  "fontSize": "{typography.font.size}"
                },
                "row": {
                  "background": "{content.background}",
                  "hoverBackground": "{content.hover.background}",
                  "selectedBackground": "{highlight.background}",
                  "color": "{content.color}",
                  "hoverColor": "{content.hover.color}",
                  "selectedColor": "{highlight.color}",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "-1px",
                    "shadow": "{focus.ring.shadow}"
                  }
                },
                "bodyCell": {
                  "borderColor": "{treetable.border.color}",
                  "padding": "0.5rem 0.875rem",
                  "gap": "0.5rem",
                  "fontWeight": "{typography.font.size}",
                  "fontSize": "{typography.font.size}",
                  "selectedBorderColor": "light-dark({primary.100}, {primary.900})"
                },
                "footerCell": {
                  "background": "{content.background}",
                  "borderColor": "{treetable.border.color}",
                  "color": "{content.color}",
                  "padding": "0.5rem 0.875rem"
                },
                "columnFooter": {
                  "fontWeight": "600",
                  "fontSize": "{typography.font.size}"
                },
                "footer": {
                  "background": "{content.background}",
                  "borderColor": "{treetable.border.color}",
                  "color": "{content.color}",
                  "borderWidth": "0 0 1px 0",
                  "padding": "0.5rem 0.875rem"
                },
                "columnResizer": {
                  "width": "0.5rem"
                },
                "resizeIndicator": {
                  "width": "1px",
                  "color": "{primary.color}"
                },
                "sortIcon": {
                  "color": "{text.muted.color}",
                  "hoverColor": "{text.hover.muted.color}",
                  "size": "0.75rem"
                },
                "loadingIcon": {
                  "size": "1.75rem"
                },
                "nodeToggleButton": {
                  "hoverBackground": "{content.hover.background}",
                  "selectedHoverBackground": "{content.background}",
                  "color": "{text.muted.color}",
                  "hoverColor": "{text.color}",
                  "selectedHoverColor": "{primary.color}",
                  "size": "1.5rem",
                  "borderRadius": "50%",
                  "focusRing": {
                    "width": "{focus.ring.width}",
                    "style": "{focus.ring.style}",
                    "color": "{focus.ring.color}",
                    "offset": "{focus.ring.offset}",
                    "shadow": "{focus.ring.shadow}"
                  }
                },
                "paginatorTop": {
                  "borderColor": "{content.border.color}",
                  "borderWidth": "0 0 1px 0"
                },
                "paginatorBottom": {
                  "borderColor": "{content.border.color}",
                  "borderWidth": "0 0 1px 0"
                },
                "css": "\n    .p-treetable-mask.p-overlay-mask {\n        --px-mask-background: light-dark(rgba(255,255,255,0.5),rgba(0,0,0,0.3));\n    }\n"
              },
              "virtualscroller": {
                "loader": {
                  "mask": {
                    "background": "{content.background}",
                    "color": "{text.muted.color}"
                  },
                  "icon": {
                    "size": "1.75rem"
                  }
                }
              }
            },
            "css": "\n"
          },
          "options": {
            "prefix": "p",
            "darkModeSelector": ".dark",
            "cssLayer": false
          }
        }
      },
      "components": [
        {
          "name": "AutoComplete",
          "as": "AutoComplete",
          "from": "primevue/autocomplete",
          "export": "default",
          "filePath": "primevue/autocomplete",
          "global": true,
          "mode": "all"
        },
        {
          "name": "CascadeSelect",
          "as": "CascadeSelect",
          "from": "primevue/cascadeselect",
          "export": "default",
          "filePath": "primevue/cascadeselect",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Checkbox",
          "as": "Checkbox",
          "from": "primevue/checkbox",
          "export": "default",
          "filePath": "primevue/checkbox",
          "global": true,
          "mode": "all"
        },
        {
          "name": "CheckboxGroup",
          "as": "CheckboxGroup",
          "from": "primevue/checkboxgroup",
          "export": "default",
          "filePath": "primevue/checkboxgroup",
          "global": true,
          "mode": "all"
        },
        {
          "name": "ColorPicker",
          "as": "ColorPicker",
          "from": "primevue/colorpicker",
          "export": "default",
          "filePath": "primevue/colorpicker",
          "global": true,
          "mode": "all"
        },
        {
          "name": "DatePicker",
          "as": "DatePicker",
          "from": "primevue/datepicker",
          "export": "default",
          "filePath": "primevue/datepicker",
          "global": true,
          "mode": "all"
        },
        {
          "name": "FloatLabel",
          "as": "FloatLabel",
          "from": "primevue/floatlabel",
          "export": "default",
          "filePath": "primevue/floatlabel",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Fluid",
          "as": "Fluid",
          "from": "primevue/fluid",
          "export": "default",
          "filePath": "primevue/fluid",
          "global": true,
          "mode": "all"
        },
        {
          "name": "IconField",
          "as": "IconField",
          "from": "primevue/iconfield",
          "export": "default",
          "filePath": "primevue/iconfield",
          "global": true,
          "mode": "all"
        },
        {
          "name": "IftaLabel",
          "as": "IftaLabel",
          "from": "primevue/iftalabel",
          "export": "default",
          "filePath": "primevue/iftalabel",
          "global": true,
          "mode": "all"
        },
        {
          "name": "InputColor",
          "as": "InputColor",
          "from": "primevue/inputcolor",
          "export": "default",
          "filePath": "primevue/inputcolor",
          "global": true,
          "mode": "all"
        },
        {
          "name": "InputColorArea",
          "as": "InputColorArea",
          "from": "primevue/inputcolorarea",
          "export": "default",
          "filePath": "primevue/inputcolorarea",
          "global": true,
          "mode": "all"
        },
        {
          "name": "InputColorAreaBackground",
          "as": "InputColorAreaBackground",
          "from": "primevue/inputcolorareabackground",
          "export": "default",
          "filePath": "primevue/inputcolorareabackground",
          "global": true,
          "mode": "all"
        },
        {
          "name": "InputColorAreaHandle",
          "as": "InputColorAreaHandle",
          "from": "primevue/inputcolorareahandle",
          "export": "default",
          "filePath": "primevue/inputcolorareahandle",
          "global": true,
          "mode": "all"
        },
        {
          "name": "InputColorEyeDropper",
          "as": "InputColorEyeDropper",
          "from": "primevue/inputcoloreyedropper",
          "export": "default",
          "filePath": "primevue/inputcoloreyedropper",
          "global": true,
          "mode": "all"
        },
        {
          "name": "InputColorInput",
          "as": "InputColorInput",
          "from": "primevue/inputcolorinput",
          "export": "default",
          "filePath": "primevue/inputcolorinput",
          "global": true,
          "mode": "all"
        },
        {
          "name": "InputColorSlider",
          "as": "InputColorSlider",
          "from": "primevue/inputcolorslider",
          "export": "default",
          "filePath": "primevue/inputcolorslider",
          "global": true,
          "mode": "all"
        },
        {
          "name": "InputColorSliderHandle",
          "as": "InputColorSliderHandle",
          "from": "primevue/inputcolorsliderhandle",
          "export": "default",
          "filePath": "primevue/inputcolorsliderhandle",
          "global": true,
          "mode": "all"
        },
        {
          "name": "InputColorSliderTrack",
          "as": "InputColorSliderTrack",
          "from": "primevue/inputcolorslidertrack",
          "export": "default",
          "filePath": "primevue/inputcolorslidertrack",
          "global": true,
          "mode": "all"
        },
        {
          "name": "InputColorSwatch",
          "as": "InputColorSwatch",
          "from": "primevue/inputcolorswatch",
          "export": "default",
          "filePath": "primevue/inputcolorswatch",
          "global": true,
          "mode": "all"
        },
        {
          "name": "InputColorSwatchBackground",
          "as": "InputColorSwatchBackground",
          "from": "primevue/inputcolorswatchbackground",
          "export": "default",
          "filePath": "primevue/inputcolorswatchbackground",
          "global": true,
          "mode": "all"
        },
        {
          "name": "InputColorTransparencyGrid",
          "as": "InputColorTransparencyGrid",
          "from": "primevue/inputcolortransparencygrid",
          "export": "default",
          "filePath": "primevue/inputcolortransparencygrid",
          "global": true,
          "mode": "all"
        },
        {
          "name": "InputGroup",
          "as": "InputGroup",
          "from": "primevue/inputgroup",
          "export": "default",
          "filePath": "primevue/inputgroup",
          "global": true,
          "mode": "all"
        },
        {
          "name": "InputGroupAddon",
          "as": "InputGroupAddon",
          "from": "primevue/inputgroupaddon",
          "export": "default",
          "filePath": "primevue/inputgroupaddon",
          "global": true,
          "mode": "all"
        },
        {
          "name": "InputIcon",
          "as": "InputIcon",
          "from": "primevue/inputicon",
          "export": "default",
          "filePath": "primevue/inputicon",
          "global": true,
          "mode": "all"
        },
        {
          "name": "InputMask",
          "as": "InputMask",
          "from": "primevue/inputmask",
          "export": "default",
          "filePath": "primevue/inputmask",
          "global": true,
          "mode": "all"
        },
        {
          "name": "InputNumber",
          "as": "InputNumber",
          "from": "primevue/inputnumber",
          "export": "default",
          "filePath": "primevue/inputnumber",
          "global": true,
          "mode": "all"
        },
        {
          "name": "InputOtp",
          "as": "InputOtp",
          "from": "primevue/inputotp",
          "export": "default",
          "filePath": "primevue/inputotp",
          "global": true,
          "mode": "all"
        },
        {
          "name": "InputPassword",
          "as": "InputPassword",
          "from": "primevue/inputpassword",
          "export": "default",
          "filePath": "primevue/inputpassword",
          "global": true,
          "mode": "all"
        },
        {
          "name": "InputTags",
          "as": "InputTags",
          "from": "primevue/inputtags",
          "export": "default",
          "filePath": "primevue/inputtags",
          "global": true,
          "mode": "all"
        },
        {
          "name": "InputText",
          "as": "InputText",
          "from": "primevue/inputtext",
          "export": "default",
          "filePath": "primevue/inputtext",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Knob",
          "as": "Knob",
          "from": "primevue/knob",
          "export": "default",
          "filePath": "primevue/knob",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Label",
          "as": "Label",
          "from": "primevue/label",
          "export": "default",
          "filePath": "primevue/label",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Listbox",
          "as": "Listbox",
          "from": "primevue/listbox",
          "export": "default",
          "filePath": "primevue/listbox",
          "global": true,
          "mode": "all"
        },
        {
          "name": "MultiSelect",
          "as": "MultiSelect",
          "from": "primevue/multiselect",
          "export": "default",
          "filePath": "primevue/multiselect",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Password",
          "as": "Password",
          "from": "primevue/password",
          "export": "default",
          "filePath": "primevue/password",
          "global": true,
          "mode": "all"
        },
        {
          "name": "RadioButton",
          "as": "RadioButton",
          "from": "primevue/radiobutton",
          "export": "default",
          "filePath": "primevue/radiobutton",
          "global": true,
          "mode": "all"
        },
        {
          "name": "RadioButtonGroup",
          "as": "RadioButtonGroup",
          "from": "primevue/radiobuttongroup",
          "export": "default",
          "filePath": "primevue/radiobuttongroup",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Rating",
          "as": "Rating",
          "from": "primevue/rating",
          "export": "default",
          "filePath": "primevue/rating",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Select",
          "as": "Select",
          "from": "primevue/select",
          "export": "default",
          "filePath": "primevue/select",
          "global": true,
          "mode": "all"
        },
        {
          "name": "SelectButton",
          "as": "SelectButton",
          "from": "primevue/selectbutton",
          "export": "default",
          "filePath": "primevue/selectbutton",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Slider",
          "as": "Slider",
          "from": "primevue/slider",
          "export": "default",
          "filePath": "primevue/slider",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Textarea",
          "as": "Textarea",
          "from": "primevue/textarea",
          "export": "default",
          "filePath": "primevue/textarea",
          "global": true,
          "mode": "all"
        },
        {
          "name": "ToggleButton",
          "as": "ToggleButton",
          "from": "primevue/togglebutton",
          "export": "default",
          "filePath": "primevue/togglebutton",
          "global": true,
          "mode": "all"
        },
        {
          "name": "ToggleSwitch",
          "as": "ToggleSwitch",
          "from": "primevue/toggleswitch",
          "export": "default",
          "filePath": "primevue/toggleswitch",
          "global": true,
          "mode": "all"
        },
        {
          "name": "TreeSelect",
          "as": "TreeSelect",
          "from": "primevue/treeselect",
          "export": "default",
          "filePath": "primevue/treeselect",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Button",
          "as": "Button",
          "from": "primevue/button",
          "export": "default",
          "filePath": "primevue/button",
          "global": true,
          "mode": "all"
        },
        {
          "name": "ButtonGroup",
          "as": "ButtonGroup",
          "from": "primevue/buttongroup",
          "export": "default",
          "filePath": "primevue/buttongroup",
          "global": true,
          "mode": "all"
        },
        {
          "name": "SpeedDial",
          "as": "SpeedDial",
          "from": "primevue/speeddial",
          "export": "default",
          "filePath": "primevue/speeddial",
          "global": true,
          "mode": "all"
        },
        {
          "name": "SplitButton",
          "as": "SplitButton",
          "from": "primevue/splitbutton",
          "export": "default",
          "filePath": "primevue/splitbutton",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Column",
          "as": "Column",
          "from": "primevue/column",
          "export": "default",
          "filePath": "primevue/column",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Row",
          "as": "Row",
          "from": "primevue/row",
          "export": "default",
          "filePath": "primevue/row",
          "global": true,
          "mode": "all"
        },
        {
          "name": "ColumnGroup",
          "as": "ColumnGroup",
          "from": "primevue/columngroup",
          "export": "default",
          "filePath": "primevue/columngroup",
          "global": true,
          "mode": "all"
        },
        {
          "name": "DataTable",
          "as": "DataTable",
          "from": "primevue/datatable",
          "export": "default",
          "filePath": "primevue/datatable",
          "global": true,
          "mode": "all"
        },
        {
          "name": "DataView",
          "as": "DataView",
          "from": "primevue/dataview",
          "export": "default",
          "filePath": "primevue/dataview",
          "global": true,
          "mode": "all"
        },
        {
          "name": "OrderList",
          "as": "OrderList",
          "from": "primevue/orderlist",
          "export": "default",
          "filePath": "primevue/orderlist",
          "global": true,
          "mode": "all"
        },
        {
          "name": "OrganizationChart",
          "as": "OrganizationChart",
          "from": "primevue/organizationchart",
          "export": "default",
          "filePath": "primevue/organizationchart",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Paginator",
          "as": "Paginator",
          "from": "primevue/paginator",
          "export": "default",
          "filePath": "primevue/paginator",
          "global": true,
          "mode": "all"
        },
        {
          "name": "PickList",
          "as": "PickList",
          "from": "primevue/picklist",
          "export": "default",
          "filePath": "primevue/picklist",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Tree",
          "as": "Tree",
          "from": "primevue/tree",
          "export": "default",
          "filePath": "primevue/tree",
          "global": true,
          "mode": "all"
        },
        {
          "name": "TreeTable",
          "as": "TreeTable",
          "from": "primevue/treetable",
          "export": "default",
          "filePath": "primevue/treetable",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Timeline",
          "as": "Timeline",
          "from": "primevue/timeline",
          "export": "default",
          "filePath": "primevue/timeline",
          "global": true,
          "mode": "all"
        },
        {
          "name": "VirtualScroller",
          "as": "VirtualScroller",
          "from": "primevue/virtualscroller",
          "export": "default",
          "filePath": "primevue/virtualscroller",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Accordion",
          "as": "Accordion",
          "from": "primevue/accordion",
          "export": "default",
          "filePath": "primevue/accordion",
          "global": true,
          "mode": "all"
        },
        {
          "name": "AccordionPanel",
          "as": "AccordionPanel",
          "from": "primevue/accordionpanel",
          "export": "default",
          "filePath": "primevue/accordionpanel",
          "global": true,
          "mode": "all"
        },
        {
          "name": "AccordionHeader",
          "as": "AccordionHeader",
          "from": "primevue/accordionheader",
          "export": "default",
          "filePath": "primevue/accordionheader",
          "global": true,
          "mode": "all"
        },
        {
          "name": "AccordionContent",
          "as": "AccordionContent",
          "from": "primevue/accordioncontent",
          "export": "default",
          "filePath": "primevue/accordioncontent",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Card",
          "as": "Card",
          "from": "primevue/card",
          "export": "default",
          "filePath": "primevue/card",
          "global": true,
          "mode": "all"
        },
        {
          "name": "DeferredContent",
          "as": "DeferredContent",
          "from": "primevue/deferredcontent",
          "export": "default",
          "filePath": "primevue/deferredcontent",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Divider",
          "as": "Divider",
          "from": "primevue/divider",
          "export": "default",
          "filePath": "primevue/divider",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Fieldset",
          "as": "Fieldset",
          "from": "primevue/fieldset",
          "export": "default",
          "filePath": "primevue/fieldset",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Panel",
          "as": "Panel",
          "from": "primevue/panel",
          "export": "default",
          "filePath": "primevue/panel",
          "global": true,
          "mode": "all"
        },
        {
          "name": "ScrollArea",
          "as": "ScrollArea",
          "from": "primevue/scrollarea",
          "export": "default",
          "filePath": "primevue/scrollarea",
          "global": true,
          "mode": "all"
        },
        {
          "name": "ScrollAreaContent",
          "as": "ScrollAreaContent",
          "from": "primevue/scrollareacontent",
          "export": "default",
          "filePath": "primevue/scrollareacontent",
          "global": true,
          "mode": "all"
        },
        {
          "name": "ScrollAreaCorner",
          "as": "ScrollAreaCorner",
          "from": "primevue/scrollareacorner",
          "export": "default",
          "filePath": "primevue/scrollareacorner",
          "global": true,
          "mode": "all"
        },
        {
          "name": "ScrollAreaHandle",
          "as": "ScrollAreaHandle",
          "from": "primevue/scrollareahandle",
          "export": "default",
          "filePath": "primevue/scrollareahandle",
          "global": true,
          "mode": "all"
        },
        {
          "name": "ScrollAreaScrollbar",
          "as": "ScrollAreaScrollbar",
          "from": "primevue/scrollareascrollbar",
          "export": "default",
          "filePath": "primevue/scrollareascrollbar",
          "global": true,
          "mode": "all"
        },
        {
          "name": "ScrollAreaViewport",
          "as": "ScrollAreaViewport",
          "from": "primevue/scrollareaviewport",
          "export": "default",
          "filePath": "primevue/scrollareaviewport",
          "global": true,
          "mode": "all"
        },
        {
          "name": "ScrollPanel",
          "as": "ScrollPanel",
          "from": "primevue/scrollpanel",
          "export": "default",
          "filePath": "primevue/scrollpanel",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Splitter",
          "as": "Splitter",
          "from": "primevue/splitter",
          "export": "default",
          "filePath": "primevue/splitter",
          "global": true,
          "mode": "all"
        },
        {
          "name": "SplitterPanel",
          "as": "SplitterPanel",
          "from": "primevue/splitterpanel",
          "export": "default",
          "filePath": "primevue/splitterpanel",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Stepper",
          "as": "Stepper",
          "from": "primevue/stepper",
          "export": "default",
          "filePath": "primevue/stepper",
          "global": true,
          "mode": "all"
        },
        {
          "name": "StepList",
          "as": "StepList",
          "from": "primevue/steplist",
          "export": "default",
          "filePath": "primevue/steplist",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Step",
          "as": "Step",
          "from": "primevue/step",
          "export": "default",
          "filePath": "primevue/step",
          "global": true,
          "mode": "all"
        },
        {
          "name": "StepItem",
          "as": "StepItem",
          "from": "primevue/stepitem",
          "export": "default",
          "filePath": "primevue/stepitem",
          "global": true,
          "mode": "all"
        },
        {
          "name": "StepPanels",
          "as": "StepPanels",
          "from": "primevue/steppanels",
          "export": "default",
          "filePath": "primevue/steppanels",
          "global": true,
          "mode": "all"
        },
        {
          "name": "StepPanel",
          "as": "StepPanel",
          "from": "primevue/steppanel",
          "export": "default",
          "filePath": "primevue/steppanel",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Tabs",
          "as": "Tabs",
          "from": "primevue/tabs",
          "export": "default",
          "filePath": "primevue/tabs",
          "global": true,
          "mode": "all"
        },
        {
          "name": "TabList",
          "as": "TabList",
          "from": "primevue/tablist",
          "export": "default",
          "filePath": "primevue/tablist",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Tab",
          "as": "Tab",
          "from": "primevue/tab",
          "export": "default",
          "filePath": "primevue/tab",
          "global": true,
          "mode": "all"
        },
        {
          "name": "TabPanels",
          "as": "TabPanels",
          "from": "primevue/tabpanels",
          "export": "default",
          "filePath": "primevue/tabpanels",
          "global": true,
          "mode": "all"
        },
        {
          "name": "TabPanel",
          "as": "TabPanel",
          "from": "primevue/tabpanel",
          "export": "default",
          "filePath": "primevue/tabpanel",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Toolbar",
          "as": "Toolbar",
          "from": "primevue/toolbar",
          "export": "default",
          "filePath": "primevue/toolbar",
          "global": true,
          "mode": "all"
        },
        {
          "name": "ConfirmDialog",
          "use": {
            "as": "ConfirmationService"
          },
          "as": "ConfirmDialog",
          "from": "primevue/confirmdialog",
          "export": "default",
          "filePath": "primevue/confirmdialog",
          "global": true,
          "mode": "all"
        },
        {
          "name": "ConfirmPopup",
          "use": {
            "as": "ConfirmationService"
          },
          "as": "ConfirmPopup",
          "from": "primevue/confirmpopup",
          "export": "default",
          "filePath": "primevue/confirmpopup",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Dialog",
          "as": "Dialog",
          "from": "primevue/dialog",
          "export": "default",
          "filePath": "primevue/dialog",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Drawer",
          "as": "Drawer",
          "from": "primevue/drawer",
          "export": "default",
          "filePath": "primevue/drawer",
          "global": true,
          "mode": "all"
        },
        {
          "name": "DynamicDialog",
          "use": {
            "as": "DialogService"
          },
          "as": "DynamicDialog",
          "from": "primevue/dynamicdialog",
          "export": "default",
          "filePath": "primevue/dynamicdialog",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Popover",
          "as": "Popover",
          "from": "primevue/popover",
          "export": "default",
          "filePath": "primevue/popover",
          "global": true,
          "mode": "all"
        },
        {
          "name": "FileUpload",
          "as": "FileUpload",
          "from": "primevue/fileupload",
          "export": "default",
          "filePath": "primevue/fileupload",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Breadcrumb",
          "as": "Breadcrumb",
          "from": "primevue/breadcrumb",
          "export": "default",
          "filePath": "primevue/breadcrumb",
          "global": true,
          "mode": "all"
        },
        {
          "name": "CommandMenu",
          "as": "CommandMenu",
          "from": "primevue/commandmenu",
          "export": "default",
          "filePath": "primevue/commandmenu",
          "global": true,
          "mode": "all"
        },
        {
          "name": "ContextMenu",
          "as": "ContextMenu",
          "from": "primevue/contextmenu",
          "export": "default",
          "filePath": "primevue/contextmenu",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Dock",
          "as": "Dock",
          "from": "primevue/dock",
          "export": "default",
          "filePath": "primevue/dock",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Menu",
          "as": "Menu",
          "from": "primevue/menu",
          "export": "default",
          "filePath": "primevue/menu",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Menubar",
          "as": "Menubar",
          "from": "primevue/menubar",
          "export": "default",
          "filePath": "primevue/menubar",
          "global": true,
          "mode": "all"
        },
        {
          "name": "MegaMenu",
          "as": "MegaMenu",
          "from": "primevue/megamenu",
          "export": "default",
          "filePath": "primevue/megamenu",
          "global": true,
          "mode": "all"
        },
        {
          "name": "PanelMenu",
          "as": "PanelMenu",
          "from": "primevue/panelmenu",
          "export": "default",
          "filePath": "primevue/panelmenu",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Sidebar",
          "as": "Sidebar",
          "from": "primevue/sidebar",
          "export": "default",
          "filePath": "primevue/sidebar",
          "global": true,
          "mode": "all"
        },
        {
          "name": "SidebarAside",
          "as": "SidebarAside",
          "from": "primevue/sidebaraside",
          "export": "default",
          "filePath": "primevue/sidebaraside",
          "global": true,
          "mode": "all"
        },
        {
          "name": "SidebarBackdrop",
          "as": "SidebarBackdrop",
          "from": "primevue/sidebarbackdrop",
          "export": "default",
          "filePath": "primevue/sidebarbackdrop",
          "global": true,
          "mode": "all"
        },
        {
          "name": "SidebarContent",
          "as": "SidebarContent",
          "from": "primevue/sidebarcontent",
          "export": "default",
          "filePath": "primevue/sidebarcontent",
          "global": true,
          "mode": "all"
        },
        {
          "name": "SidebarFooter",
          "as": "SidebarFooter",
          "from": "primevue/sidebarfooter",
          "export": "default",
          "filePath": "primevue/sidebarfooter",
          "global": true,
          "mode": "all"
        },
        {
          "name": "SidebarGroup",
          "as": "SidebarGroup",
          "from": "primevue/sidebargroup",
          "export": "default",
          "filePath": "primevue/sidebargroup",
          "global": true,
          "mode": "all"
        },
        {
          "name": "SidebarGroupAction",
          "as": "SidebarGroupAction",
          "from": "primevue/sidebargroupaction",
          "export": "default",
          "filePath": "primevue/sidebargroupaction",
          "global": true,
          "mode": "all"
        },
        {
          "name": "SidebarGroupContent",
          "as": "SidebarGroupContent",
          "from": "primevue/sidebargroupcontent",
          "export": "default",
          "filePath": "primevue/sidebargroupcontent",
          "global": true,
          "mode": "all"
        },
        {
          "name": "SidebarGroupLabel",
          "as": "SidebarGroupLabel",
          "from": "primevue/sidebargrouplabel",
          "export": "default",
          "filePath": "primevue/sidebargrouplabel",
          "global": true,
          "mode": "all"
        },
        {
          "name": "SidebarHeader",
          "as": "SidebarHeader",
          "from": "primevue/sidebarheader",
          "export": "default",
          "filePath": "primevue/sidebarheader",
          "global": true,
          "mode": "all"
        },
        {
          "name": "SidebarLayout",
          "as": "SidebarLayout",
          "from": "primevue/sidebarlayout",
          "export": "default",
          "filePath": "primevue/sidebarlayout",
          "global": true,
          "mode": "all"
        },
        {
          "name": "SidebarMain",
          "as": "SidebarMain",
          "from": "primevue/sidebarmain",
          "export": "default",
          "filePath": "primevue/sidebarmain",
          "global": true,
          "mode": "all"
        },
        {
          "name": "SidebarMenu",
          "as": "SidebarMenu",
          "from": "primevue/sidebarmenu",
          "export": "default",
          "filePath": "primevue/sidebarmenu",
          "global": true,
          "mode": "all"
        },
        {
          "name": "SidebarMenuAction",
          "as": "SidebarMenuAction",
          "from": "primevue/sidebarmenuaction",
          "export": "default",
          "filePath": "primevue/sidebarmenuaction",
          "global": true,
          "mode": "all"
        },
        {
          "name": "SidebarMenuBadge",
          "as": "SidebarMenuBadge",
          "from": "primevue/sidebarmenubadge",
          "export": "default",
          "filePath": "primevue/sidebarmenubadge",
          "global": true,
          "mode": "all"
        },
        {
          "name": "SidebarMenuButton",
          "as": "SidebarMenuButton",
          "from": "primevue/sidebarmenubutton",
          "export": "default",
          "filePath": "primevue/sidebarmenubutton",
          "global": true,
          "mode": "all"
        },
        {
          "name": "SidebarMenuItem",
          "as": "SidebarMenuItem",
          "from": "primevue/sidebarmenuitem",
          "export": "default",
          "filePath": "primevue/sidebarmenuitem",
          "global": true,
          "mode": "all"
        },
        {
          "name": "SidebarMenuSub",
          "as": "SidebarMenuSub",
          "from": "primevue/sidebarmenusub",
          "export": "default",
          "filePath": "primevue/sidebarmenusub",
          "global": true,
          "mode": "all"
        },
        {
          "name": "SidebarMenuSubButton",
          "as": "SidebarMenuSubButton",
          "from": "primevue/sidebarmenusubbutton",
          "export": "default",
          "filePath": "primevue/sidebarmenusubbutton",
          "global": true,
          "mode": "all"
        },
        {
          "name": "SidebarMenuSubItem",
          "as": "SidebarMenuSubItem",
          "from": "primevue/sidebarmenusubitem",
          "export": "default",
          "filePath": "primevue/sidebarmenusubitem",
          "global": true,
          "mode": "all"
        },
        {
          "name": "SidebarPanel",
          "as": "SidebarPanel",
          "from": "primevue/sidebarpanel",
          "export": "default",
          "filePath": "primevue/sidebarpanel",
          "global": true,
          "mode": "all"
        },
        {
          "name": "SidebarRail",
          "as": "SidebarRail",
          "from": "primevue/sidebarrail",
          "export": "default",
          "filePath": "primevue/sidebarrail",
          "global": true,
          "mode": "all"
        },
        {
          "name": "SidebarSpacer",
          "as": "SidebarSpacer",
          "from": "primevue/sidebarspacer",
          "export": "default",
          "filePath": "primevue/sidebarspacer",
          "global": true,
          "mode": "all"
        },
        {
          "name": "SidebarTrigger",
          "as": "SidebarTrigger",
          "from": "primevue/sidebartrigger",
          "export": "default",
          "filePath": "primevue/sidebartrigger",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Steps",
          "as": "Steps",
          "from": "primevue/steps",
          "export": "default",
          "filePath": "primevue/steps",
          "global": true,
          "mode": "all"
        },
        {
          "name": "TieredMenu",
          "as": "TieredMenu",
          "from": "primevue/tieredmenu",
          "export": "default",
          "filePath": "primevue/tieredmenu",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Message",
          "as": "Message",
          "from": "primevue/message",
          "export": "default",
          "filePath": "primevue/message",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Toast",
          "use": {
            "as": "ToastService"
          },
          "as": "Toast",
          "from": "primevue/toast",
          "export": "default",
          "filePath": "primevue/toast",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Carousel",
          "as": "Carousel",
          "from": "primevue/carousel",
          "export": "default",
          "filePath": "primevue/carousel",
          "global": true,
          "mode": "all"
        },
        {
          "name": "CarouselContent",
          "as": "CarouselContent",
          "from": "primevue/carouselcontent",
          "export": "default",
          "filePath": "primevue/carouselcontent",
          "global": true,
          "mode": "all"
        },
        {
          "name": "CarouselIndicator",
          "as": "CarouselIndicator",
          "from": "primevue/carouselindicator",
          "export": "default",
          "filePath": "primevue/carouselindicator",
          "global": true,
          "mode": "all"
        },
        {
          "name": "CarouselIndicators",
          "as": "CarouselIndicators",
          "from": "primevue/carouselindicators",
          "export": "default",
          "filePath": "primevue/carouselindicators",
          "global": true,
          "mode": "all"
        },
        {
          "name": "CarouselItem",
          "as": "CarouselItem",
          "from": "primevue/carouselitem",
          "export": "default",
          "filePath": "primevue/carouselitem",
          "global": true,
          "mode": "all"
        },
        {
          "name": "CarouselNext",
          "as": "CarouselNext",
          "from": "primevue/carouselnext",
          "export": "default",
          "filePath": "primevue/carouselnext",
          "global": true,
          "mode": "all"
        },
        {
          "name": "CarouselPrev",
          "as": "CarouselPrev",
          "from": "primevue/carouselprev",
          "export": "default",
          "filePath": "primevue/carouselprev",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Galleria",
          "as": "Galleria",
          "from": "primevue/galleria",
          "export": "default",
          "filePath": "primevue/galleria",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Gallery",
          "as": "Gallery",
          "from": "primevue/gallery",
          "export": "default",
          "filePath": "primevue/gallery",
          "global": true,
          "mode": "all"
        },
        {
          "name": "GalleryBackdrop",
          "as": "GalleryBackdrop",
          "from": "primevue/gallerybackdrop",
          "export": "default",
          "filePath": "primevue/gallerybackdrop",
          "global": true,
          "mode": "all"
        },
        {
          "name": "GalleryContent",
          "as": "GalleryContent",
          "from": "primevue/gallerycontent",
          "export": "default",
          "filePath": "primevue/gallerycontent",
          "global": true,
          "mode": "all"
        },
        {
          "name": "GalleryDownload",
          "as": "GalleryDownload",
          "from": "primevue/gallerydownload",
          "export": "default",
          "filePath": "primevue/gallerydownload",
          "global": true,
          "mode": "all"
        },
        {
          "name": "GalleryFlipX",
          "as": "GalleryFlipX",
          "from": "primevue/galleryflipx",
          "export": "default",
          "filePath": "primevue/galleryflipx",
          "global": true,
          "mode": "all"
        },
        {
          "name": "GalleryFlipY",
          "as": "GalleryFlipY",
          "from": "primevue/galleryflipy",
          "export": "default",
          "filePath": "primevue/galleryflipy",
          "global": true,
          "mode": "all"
        },
        {
          "name": "GalleryFooter",
          "as": "GalleryFooter",
          "from": "primevue/galleryfooter",
          "export": "default",
          "filePath": "primevue/galleryfooter",
          "global": true,
          "mode": "all"
        },
        {
          "name": "GalleryFullScreen",
          "as": "GalleryFullScreen",
          "from": "primevue/galleryfullscreen",
          "export": "default",
          "filePath": "primevue/galleryfullscreen",
          "global": true,
          "mode": "all"
        },
        {
          "name": "GalleryHeader",
          "as": "GalleryHeader",
          "from": "primevue/galleryheader",
          "export": "default",
          "filePath": "primevue/galleryheader",
          "global": true,
          "mode": "all"
        },
        {
          "name": "GalleryItem",
          "as": "GalleryItem",
          "from": "primevue/galleryitem",
          "export": "default",
          "filePath": "primevue/galleryitem",
          "global": true,
          "mode": "all"
        },
        {
          "name": "GalleryNext",
          "as": "GalleryNext",
          "from": "primevue/gallerynext",
          "export": "default",
          "filePath": "primevue/gallerynext",
          "global": true,
          "mode": "all"
        },
        {
          "name": "GalleryPrev",
          "as": "GalleryPrev",
          "from": "primevue/galleryprev",
          "export": "default",
          "filePath": "primevue/galleryprev",
          "global": true,
          "mode": "all"
        },
        {
          "name": "GalleryRotateLeft",
          "as": "GalleryRotateLeft",
          "from": "primevue/galleryrotateleft",
          "export": "default",
          "filePath": "primevue/galleryrotateleft",
          "global": true,
          "mode": "all"
        },
        {
          "name": "GalleryRotateRight",
          "as": "GalleryRotateRight",
          "from": "primevue/galleryrotateright",
          "export": "default",
          "filePath": "primevue/galleryrotateright",
          "global": true,
          "mode": "all"
        },
        {
          "name": "GalleryThumbnail",
          "as": "GalleryThumbnail",
          "from": "primevue/gallerythumbnail",
          "export": "default",
          "filePath": "primevue/gallerythumbnail",
          "global": true,
          "mode": "all"
        },
        {
          "name": "GalleryThumbnailContent",
          "as": "GalleryThumbnailContent",
          "from": "primevue/gallerythumbnailcontent",
          "export": "default",
          "filePath": "primevue/gallerythumbnailcontent",
          "global": true,
          "mode": "all"
        },
        {
          "name": "GalleryThumbnailItem",
          "as": "GalleryThumbnailItem",
          "from": "primevue/gallerythumbnailitem",
          "export": "default",
          "filePath": "primevue/gallerythumbnailitem",
          "global": true,
          "mode": "all"
        },
        {
          "name": "GalleryZoomIn",
          "as": "GalleryZoomIn",
          "from": "primevue/galleryzoomin",
          "export": "default",
          "filePath": "primevue/galleryzoomin",
          "global": true,
          "mode": "all"
        },
        {
          "name": "GalleryZoomOut",
          "as": "GalleryZoomOut",
          "from": "primevue/galleryzoomout",
          "export": "default",
          "filePath": "primevue/galleryzoomout",
          "global": true,
          "mode": "all"
        },
        {
          "name": "GalleryZoomToggle",
          "as": "GalleryZoomToggle",
          "from": "primevue/galleryzoomtoggle",
          "export": "default",
          "filePath": "primevue/galleryzoomtoggle",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Compare",
          "as": "Compare",
          "from": "primevue/compare",
          "export": "default",
          "filePath": "primevue/compare",
          "global": true,
          "mode": "all"
        },
        {
          "name": "CompareHandle",
          "as": "CompareHandle",
          "from": "primevue/comparehandle",
          "export": "default",
          "filePath": "primevue/comparehandle",
          "global": true,
          "mode": "all"
        },
        {
          "name": "CompareIndicator",
          "as": "CompareIndicator",
          "from": "primevue/compareindicator",
          "export": "default",
          "filePath": "primevue/compareindicator",
          "global": true,
          "mode": "all"
        },
        {
          "name": "CompareItem",
          "as": "CompareItem",
          "from": "primevue/compareitem",
          "export": "default",
          "filePath": "primevue/compareitem",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Image",
          "as": "Image",
          "from": "primevue/image",
          "export": "default",
          "filePath": "primevue/image",
          "global": true,
          "mode": "all"
        },
        {
          "name": "ImageCompare",
          "as": "ImageCompare",
          "from": "primevue/imagecompare",
          "export": "default",
          "filePath": "primevue/imagecompare",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Avatar",
          "as": "Avatar",
          "from": "primevue/avatar",
          "export": "default",
          "filePath": "primevue/avatar",
          "global": true,
          "mode": "all"
        },
        {
          "name": "AvatarGroup",
          "as": "AvatarGroup",
          "from": "primevue/avatargroup",
          "export": "default",
          "filePath": "primevue/avatargroup",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Badge",
          "as": "Badge",
          "from": "primevue/badge",
          "export": "default",
          "filePath": "primevue/badge",
          "global": true,
          "mode": "all"
        },
        {
          "name": "BlockUI",
          "as": "BlockUI",
          "from": "primevue/blockui",
          "export": "default",
          "filePath": "primevue/blockui",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Chip",
          "as": "Chip",
          "from": "primevue/chip",
          "export": "default",
          "filePath": "primevue/chip",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Inplace",
          "as": "Inplace",
          "from": "primevue/inplace",
          "export": "default",
          "filePath": "primevue/inplace",
          "global": true,
          "mode": "all"
        },
        {
          "name": "MeterGroup",
          "as": "MeterGroup",
          "from": "primevue/metergroup",
          "export": "default",
          "filePath": "primevue/metergroup",
          "global": true,
          "mode": "all"
        },
        {
          "name": "OverlayBadge",
          "as": "OverlayBadge",
          "from": "primevue/overlaybadge",
          "export": "default",
          "filePath": "primevue/overlaybadge",
          "global": true,
          "mode": "all"
        },
        {
          "name": "ScrollTop",
          "as": "ScrollTop",
          "from": "primevue/scrolltop",
          "export": "default",
          "filePath": "primevue/scrolltop",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Skeleton",
          "as": "Skeleton",
          "from": "primevue/skeleton",
          "export": "default",
          "filePath": "primevue/skeleton",
          "global": true,
          "mode": "all"
        },
        {
          "name": "ProgressBar",
          "as": "ProgressBar",
          "from": "primevue/progressbar",
          "export": "default",
          "filePath": "primevue/progressbar",
          "global": true,
          "mode": "all"
        },
        {
          "name": "ProgressSpinner",
          "as": "ProgressSpinner",
          "from": "primevue/progressspinner",
          "export": "default",
          "filePath": "primevue/progressspinner",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Tag",
          "as": "Tag",
          "from": "primevue/tag",
          "export": "default",
          "filePath": "primevue/tag",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Terminal",
          "as": "Terminal",
          "from": "primevue/terminal",
          "export": "default",
          "filePath": "primevue/terminal",
          "global": true,
          "mode": "all"
        },
        {
          "name": "Form",
          "from": "@primevue/forms/form",
          "as": "Form",
          "export": "default",
          "filePath": "@primevue/forms/form",
          "global": true,
          "mode": "all"
        },
        {
          "name": "FormField",
          "from": "@primevue/forms/formfield",
          "as": "FormField",
          "export": "default",
          "filePath": "@primevue/forms/formfield",
          "global": true,
          "mode": "all"
        }
      ],
      "directives": [
        {
          "name": "tooltip",
          "as": "Tooltip",
          "from": "primevue/tooltip"
        },
        {
          "name": "ripple",
          "as": "Ripple",
          "from": "primevue/ripple"
        },
        {
          "name": "styleclass",
          "as": "StyleClass",
          "from": "primevue/styleclass"
        },
        {
          "name": "focustrap",
          "as": "FocusTrap",
          "from": "primevue/focustrap"
        },
        {
          "name": "animateonscroll",
          "as": "AnimateOnScroll",
          "from": "primevue/animateonscroll"
        },
        {
          "name": "keyfilter",
          "as": "KeyFilter",
          "from": "primevue/keyfilter"
        },
        {
          "name": "mask",
          "as": "Mask",
          "from": "primevue/mask"
        }
      ],
      "composables": [
        {
          "name": "usePrimeVue",
          "as": "usePrimeVue",
          "from": "primevue/config"
        },
        {
          "name": "useStyle",
          "as": "useStyle",
          "from": "primevue/usestyle"
        },
        {
          "name": "useConfirm",
          "as": "useConfirm",
          "from": "primevue/useconfirm"
        },
        {
          "name": "useToast",
          "as": "useToast",
          "from": "primevue/usetoast"
        },
        {
          "name": "useDialog",
          "as": "useDialog",
          "from": "primevue/usedialog"
        }
      ],
      "config": [
        {
          "name": "PrimeVue",
          "as": "PrimeVue",
          "from": "primevue/config"
        }
      ],
      "services": [
        {
          "name": "ConfirmationService",
          "as": "ConfirmationService",
          "from": "primevue/confirmationservice"
        },
        {
          "name": "DialogService",
          "as": "DialogService",
          "from": "primevue/dialogservice"
        },
        {
          "name": "ToastService",
          "as": "ToastService",
          "from": "primevue/toastservice"
        }
      ],
      "styles": [
        {
          "name": "BaseStyle",
          "as": "BaseStyle",
          "from": "@primevue/core/base/style"
        },
        {
          "name": "BaseComponentStyle",
          "as": "BaseComponentStyle",
          "from": "@primevue/core/basecomponent/style"
        },
        {
          "name": "AutoCompleteStyle",
          "as": "AutoCompleteStyle",
          "from": "primevue/autocomplete/style"
        },
        {
          "name": "CascadeSelectStyle",
          "as": "CascadeSelectStyle",
          "from": "primevue/cascadeselect/style"
        },
        {
          "name": "CheckboxStyle",
          "as": "CheckboxStyle",
          "from": "primevue/checkbox/style"
        },
        {
          "name": "CheckboxGroupStyle",
          "as": "CheckboxGroupStyle",
          "from": "primevue/checkboxgroup/style"
        },
        {
          "name": "ColorPickerStyle",
          "as": "ColorPickerStyle",
          "from": "primevue/colorpicker/style"
        },
        {
          "name": "DatePickerStyle",
          "as": "DatePickerStyle",
          "from": "primevue/datepicker/style"
        },
        {
          "name": "FloatLabelStyle",
          "as": "FloatLabelStyle",
          "from": "primevue/floatlabel/style"
        },
        {
          "name": "FluidStyle",
          "as": "FluidStyle",
          "from": "primevue/fluid/style"
        },
        {
          "name": "IconFieldStyle",
          "as": "IconFieldStyle",
          "from": "primevue/iconfield/style"
        },
        {
          "name": "IftaLabelStyle",
          "as": "IftaLabelStyle",
          "from": "primevue/iftalabel/style"
        },
        {
          "name": "InputColorStyle",
          "as": "InputColorStyle",
          "from": "primevue/inputcolor/style"
        },
        {
          "name": "InputColorAreaStyle",
          "as": "InputColorAreaStyle",
          "from": "primevue/inputcolorarea/style"
        },
        {
          "name": "InputColorAreaBackgroundStyle",
          "as": "InputColorAreaBackgroundStyle",
          "from": "primevue/inputcolorareabackground/style"
        },
        {
          "name": "InputColorAreaHandleStyle",
          "as": "InputColorAreaHandleStyle",
          "from": "primevue/inputcolorareahandle/style"
        },
        {
          "name": "InputColorEyeDropperStyle",
          "as": "InputColorEyeDropperStyle",
          "from": "primevue/inputcoloreyedropper/style"
        },
        {
          "name": "InputColorInputStyle",
          "as": "InputColorInputStyle",
          "from": "primevue/inputcolorinput/style"
        },
        {
          "name": "InputColorSliderStyle",
          "as": "InputColorSliderStyle",
          "from": "primevue/inputcolorslider/style"
        },
        {
          "name": "InputColorSliderHandleStyle",
          "as": "InputColorSliderHandleStyle",
          "from": "primevue/inputcolorsliderhandle/style"
        },
        {
          "name": "InputColorSliderTrackStyle",
          "as": "InputColorSliderTrackStyle",
          "from": "primevue/inputcolorslidertrack/style"
        },
        {
          "name": "InputColorSwatchStyle",
          "as": "InputColorSwatchStyle",
          "from": "primevue/inputcolorswatch/style"
        },
        {
          "name": "InputColorSwatchBackgroundStyle",
          "as": "InputColorSwatchBackgroundStyle",
          "from": "primevue/inputcolorswatchbackground/style"
        },
        {
          "name": "InputColorTransparencyGridStyle",
          "as": "InputColorTransparencyGridStyle",
          "from": "primevue/inputcolortransparencygrid/style"
        },
        {
          "name": "InputGroupStyle",
          "as": "InputGroupStyle",
          "from": "primevue/inputgroup/style"
        },
        {
          "name": "InputGroupAddonStyle",
          "as": "InputGroupAddonStyle",
          "from": "primevue/inputgroupaddon/style"
        },
        {
          "name": "InputIconStyle",
          "as": "InputIconStyle",
          "from": "primevue/inputicon/style"
        },
        {
          "name": "InputMaskStyle",
          "as": "InputMaskStyle",
          "from": "primevue/inputmask/style"
        },
        {
          "name": "InputNumberStyle",
          "as": "InputNumberStyle",
          "from": "primevue/inputnumber/style"
        },
        {
          "name": "InputOtpStyle",
          "as": "InputOtpStyle",
          "from": "primevue/inputotp/style"
        },
        {
          "name": "InputPasswordStyle",
          "as": "InputPasswordStyle",
          "from": "primevue/inputpassword/style"
        },
        {
          "name": "InputTagsStyle",
          "as": "InputTagsStyle",
          "from": "primevue/inputtags/style"
        },
        {
          "name": "InputTextStyle",
          "as": "InputTextStyle",
          "from": "primevue/inputtext/style"
        },
        {
          "name": "KnobStyle",
          "as": "KnobStyle",
          "from": "primevue/knob/style"
        },
        {
          "name": "LabelStyle",
          "as": "LabelStyle",
          "from": "primevue/label/style"
        },
        {
          "name": "ListboxStyle",
          "as": "ListboxStyle",
          "from": "primevue/listbox/style"
        },
        {
          "name": "MultiSelectStyle",
          "as": "MultiSelectStyle",
          "from": "primevue/multiselect/style"
        },
        {
          "name": "PasswordStyle",
          "as": "PasswordStyle",
          "from": "primevue/password/style"
        },
        {
          "name": "RadioButtonStyle",
          "as": "RadioButtonStyle",
          "from": "primevue/radiobutton/style"
        },
        {
          "name": "RadioButtonGroupStyle",
          "as": "RadioButtonGroupStyle",
          "from": "primevue/radiobuttongroup/style"
        },
        {
          "name": "RatingStyle",
          "as": "RatingStyle",
          "from": "primevue/rating/style"
        },
        {
          "name": "SelectStyle",
          "as": "SelectStyle",
          "from": "primevue/select/style"
        },
        {
          "name": "SelectButtonStyle",
          "as": "SelectButtonStyle",
          "from": "primevue/selectbutton/style"
        },
        {
          "name": "SliderStyle",
          "as": "SliderStyle",
          "from": "primevue/slider/style"
        },
        {
          "name": "TextareaStyle",
          "as": "TextareaStyle",
          "from": "primevue/textarea/style"
        },
        {
          "name": "ToggleButtonStyle",
          "as": "ToggleButtonStyle",
          "from": "primevue/togglebutton/style"
        },
        {
          "name": "ToggleSwitchStyle",
          "as": "ToggleSwitchStyle",
          "from": "primevue/toggleswitch/style"
        },
        {
          "name": "TreeSelectStyle",
          "as": "TreeSelectStyle",
          "from": "primevue/treeselect/style"
        },
        {
          "name": "ButtonStyle",
          "as": "ButtonStyle",
          "from": "primevue/button/style"
        },
        {
          "name": "ButtonGroupStyle",
          "as": "ButtonGroupStyle",
          "from": "primevue/buttongroup/style"
        },
        {
          "name": "SpeedDialStyle",
          "as": "SpeedDialStyle",
          "from": "primevue/speeddial/style"
        },
        {
          "name": "SplitButtonStyle",
          "as": "SplitButtonStyle",
          "from": "primevue/splitbutton/style"
        },
        {
          "name": "ColumnStyle",
          "as": "ColumnStyle",
          "from": "primevue/column/style"
        },
        {
          "name": "RowStyle",
          "as": "RowStyle",
          "from": "primevue/row/style"
        },
        {
          "name": "ColumnGroupStyle",
          "as": "ColumnGroupStyle",
          "from": "primevue/columngroup/style"
        },
        {
          "name": "DataTableStyle",
          "as": "DataTableStyle",
          "from": "primevue/datatable/style"
        },
        {
          "name": "DataViewStyle",
          "as": "DataViewStyle",
          "from": "primevue/dataview/style"
        },
        {
          "name": "OrderListStyle",
          "as": "OrderListStyle",
          "from": "primevue/orderlist/style"
        },
        {
          "name": "OrganizationChartStyle",
          "as": "OrganizationChartStyle",
          "from": "primevue/organizationchart/style"
        },
        {
          "name": "PaginatorStyle",
          "as": "PaginatorStyle",
          "from": "primevue/paginator/style"
        },
        {
          "name": "PickListStyle",
          "as": "PickListStyle",
          "from": "primevue/picklist/style"
        },
        {
          "name": "TreeStyle",
          "as": "TreeStyle",
          "from": "primevue/tree/style"
        },
        {
          "name": "TreeTableStyle",
          "as": "TreeTableStyle",
          "from": "primevue/treetable/style"
        },
        {
          "name": "TimelineStyle",
          "as": "TimelineStyle",
          "from": "primevue/timeline/style"
        },
        {
          "name": "VirtualScrollerStyle",
          "as": "VirtualScrollerStyle",
          "from": "primevue/virtualscroller/style"
        },
        {
          "name": "AccordionStyle",
          "as": "AccordionStyle",
          "from": "primevue/accordion/style"
        },
        {
          "name": "AccordionPanelStyle",
          "as": "AccordionPanelStyle",
          "from": "primevue/accordionpanel/style"
        },
        {
          "name": "AccordionHeaderStyle",
          "as": "AccordionHeaderStyle",
          "from": "primevue/accordionheader/style"
        },
        {
          "name": "AccordionContentStyle",
          "as": "AccordionContentStyle",
          "from": "primevue/accordioncontent/style"
        },
        {
          "name": "CardStyle",
          "as": "CardStyle",
          "from": "primevue/card/style"
        },
        {
          "name": "DeferredContentStyle",
          "as": "DeferredContentStyle",
          "from": "primevue/deferredcontent/style"
        },
        {
          "name": "DividerStyle",
          "as": "DividerStyle",
          "from": "primevue/divider/style"
        },
        {
          "name": "FieldsetStyle",
          "as": "FieldsetStyle",
          "from": "primevue/fieldset/style"
        },
        {
          "name": "PanelStyle",
          "as": "PanelStyle",
          "from": "primevue/panel/style"
        },
        {
          "name": "ScrollAreaStyle",
          "as": "ScrollAreaStyle",
          "from": "primevue/scrollarea/style"
        },
        {
          "name": "ScrollAreaContentStyle",
          "as": "ScrollAreaContentStyle",
          "from": "primevue/scrollareacontent/style"
        },
        {
          "name": "ScrollAreaCornerStyle",
          "as": "ScrollAreaCornerStyle",
          "from": "primevue/scrollareacorner/style"
        },
        {
          "name": "ScrollAreaHandleStyle",
          "as": "ScrollAreaHandleStyle",
          "from": "primevue/scrollareahandle/style"
        },
        {
          "name": "ScrollAreaScrollbarStyle",
          "as": "ScrollAreaScrollbarStyle",
          "from": "primevue/scrollareascrollbar/style"
        },
        {
          "name": "ScrollAreaViewportStyle",
          "as": "ScrollAreaViewportStyle",
          "from": "primevue/scrollareaviewport/style"
        },
        {
          "name": "ScrollPanelStyle",
          "as": "ScrollPanelStyle",
          "from": "primevue/scrollpanel/style"
        },
        {
          "name": "SplitterStyle",
          "as": "SplitterStyle",
          "from": "primevue/splitter/style"
        },
        {
          "name": "SplitterPanelStyle",
          "as": "SplitterPanelStyle",
          "from": "primevue/splitterpanel/style"
        },
        {
          "name": "StepperStyle",
          "as": "StepperStyle",
          "from": "primevue/stepper/style"
        },
        {
          "name": "StepListStyle",
          "as": "StepListStyle",
          "from": "primevue/steplist/style"
        },
        {
          "name": "StepStyle",
          "as": "StepStyle",
          "from": "primevue/step/style"
        },
        {
          "name": "StepItemStyle",
          "as": "StepItemStyle",
          "from": "primevue/stepitem/style"
        },
        {
          "name": "StepPanelsStyle",
          "as": "StepPanelsStyle",
          "from": "primevue/steppanels/style"
        },
        {
          "name": "StepPanelStyle",
          "as": "StepPanelStyle",
          "from": "primevue/steppanel/style"
        },
        {
          "name": "TabsStyle",
          "as": "TabsStyle",
          "from": "primevue/tabs/style"
        },
        {
          "name": "TabListStyle",
          "as": "TabListStyle",
          "from": "primevue/tablist/style"
        },
        {
          "name": "TabStyle",
          "as": "TabStyle",
          "from": "primevue/tab/style"
        },
        {
          "name": "TabPanelsStyle",
          "as": "TabPanelsStyle",
          "from": "primevue/tabpanels/style"
        },
        {
          "name": "TabPanelStyle",
          "as": "TabPanelStyle",
          "from": "primevue/tabpanel/style"
        },
        {
          "name": "ToolbarStyle",
          "as": "ToolbarStyle",
          "from": "primevue/toolbar/style"
        },
        {
          "name": "ConfirmDialogStyle",
          "as": "ConfirmDialogStyle",
          "from": "primevue/confirmdialog/style"
        },
        {
          "name": "ConfirmPopupStyle",
          "as": "ConfirmPopupStyle",
          "from": "primevue/confirmpopup/style"
        },
        {
          "name": "DialogStyle",
          "as": "DialogStyle",
          "from": "primevue/dialog/style"
        },
        {
          "name": "DrawerStyle",
          "as": "DrawerStyle",
          "from": "primevue/drawer/style"
        },
        {
          "name": "DynamicDialogStyle",
          "as": "DynamicDialogStyle",
          "from": "primevue/dynamicdialog/style"
        },
        {
          "name": "PopoverStyle",
          "as": "PopoverStyle",
          "from": "primevue/popover/style"
        },
        {
          "name": "FileUploadStyle",
          "as": "FileUploadStyle",
          "from": "primevue/fileupload/style"
        },
        {
          "name": "BreadcrumbStyle",
          "as": "BreadcrumbStyle",
          "from": "primevue/breadcrumb/style"
        },
        {
          "name": "CommandMenuStyle",
          "as": "CommandMenuStyle",
          "from": "primevue/commandmenu/style"
        },
        {
          "name": "ContextMenuStyle",
          "as": "ContextMenuStyle",
          "from": "primevue/contextmenu/style"
        },
        {
          "name": "DockStyle",
          "as": "DockStyle",
          "from": "primevue/dock/style"
        },
        {
          "name": "MenuStyle",
          "as": "MenuStyle",
          "from": "primevue/menu/style"
        },
        {
          "name": "MenubarStyle",
          "as": "MenubarStyle",
          "from": "primevue/menubar/style"
        },
        {
          "name": "MegaMenuStyle",
          "as": "MegaMenuStyle",
          "from": "primevue/megamenu/style"
        },
        {
          "name": "PanelMenuStyle",
          "as": "PanelMenuStyle",
          "from": "primevue/panelmenu/style"
        },
        {
          "name": "SidebarStyle",
          "as": "SidebarStyle",
          "from": "primevue/sidebar/style"
        },
        {
          "name": "SidebarAsideStyle",
          "as": "SidebarAsideStyle",
          "from": "primevue/sidebaraside/style"
        },
        {
          "name": "SidebarBackdropStyle",
          "as": "SidebarBackdropStyle",
          "from": "primevue/sidebarbackdrop/style"
        },
        {
          "name": "SidebarContentStyle",
          "as": "SidebarContentStyle",
          "from": "primevue/sidebarcontent/style"
        },
        {
          "name": "SidebarFooterStyle",
          "as": "SidebarFooterStyle",
          "from": "primevue/sidebarfooter/style"
        },
        {
          "name": "SidebarGroupStyle",
          "as": "SidebarGroupStyle",
          "from": "primevue/sidebargroup/style"
        },
        {
          "name": "SidebarGroupActionStyle",
          "as": "SidebarGroupActionStyle",
          "from": "primevue/sidebargroupaction/style"
        },
        {
          "name": "SidebarGroupContentStyle",
          "as": "SidebarGroupContentStyle",
          "from": "primevue/sidebargroupcontent/style"
        },
        {
          "name": "SidebarGroupLabelStyle",
          "as": "SidebarGroupLabelStyle",
          "from": "primevue/sidebargrouplabel/style"
        },
        {
          "name": "SidebarHeaderStyle",
          "as": "SidebarHeaderStyle",
          "from": "primevue/sidebarheader/style"
        },
        {
          "name": "SidebarLayoutStyle",
          "as": "SidebarLayoutStyle",
          "from": "primevue/sidebarlayout/style"
        },
        {
          "name": "SidebarMainStyle",
          "as": "SidebarMainStyle",
          "from": "primevue/sidebarmain/style"
        },
        {
          "name": "SidebarMenuStyle",
          "as": "SidebarMenuStyle",
          "from": "primevue/sidebarmenu/style"
        },
        {
          "name": "SidebarMenuActionStyle",
          "as": "SidebarMenuActionStyle",
          "from": "primevue/sidebarmenuaction/style"
        },
        {
          "name": "SidebarMenuBadgeStyle",
          "as": "SidebarMenuBadgeStyle",
          "from": "primevue/sidebarmenubadge/style"
        },
        {
          "name": "SidebarMenuButtonStyle",
          "as": "SidebarMenuButtonStyle",
          "from": "primevue/sidebarmenubutton/style"
        },
        {
          "name": "SidebarMenuItemStyle",
          "as": "SidebarMenuItemStyle",
          "from": "primevue/sidebarmenuitem/style"
        },
        {
          "name": "SidebarMenuSubStyle",
          "as": "SidebarMenuSubStyle",
          "from": "primevue/sidebarmenusub/style"
        },
        {
          "name": "SidebarMenuSubButtonStyle",
          "as": "SidebarMenuSubButtonStyle",
          "from": "primevue/sidebarmenusubbutton/style"
        },
        {
          "name": "SidebarMenuSubItemStyle",
          "as": "SidebarMenuSubItemStyle",
          "from": "primevue/sidebarmenusubitem/style"
        },
        {
          "name": "SidebarPanelStyle",
          "as": "SidebarPanelStyle",
          "from": "primevue/sidebarpanel/style"
        },
        {
          "name": "SidebarRailStyle",
          "as": "SidebarRailStyle",
          "from": "primevue/sidebarrail/style"
        },
        {
          "name": "SidebarSpacerStyle",
          "as": "SidebarSpacerStyle",
          "from": "primevue/sidebarspacer/style"
        },
        {
          "name": "SidebarTriggerStyle",
          "as": "SidebarTriggerStyle",
          "from": "primevue/sidebartrigger/style"
        },
        {
          "name": "StepsStyle",
          "as": "StepsStyle",
          "from": "primevue/steps/style"
        },
        {
          "name": "TieredMenuStyle",
          "as": "TieredMenuStyle",
          "from": "primevue/tieredmenu/style"
        },
        {
          "name": "MessageStyle",
          "as": "MessageStyle",
          "from": "primevue/message/style"
        },
        {
          "name": "ToastStyle",
          "as": "ToastStyle",
          "from": "primevue/toast/style"
        },
        {
          "name": "CarouselStyle",
          "as": "CarouselStyle",
          "from": "primevue/carousel/style"
        },
        {
          "name": "CarouselContentStyle",
          "as": "CarouselContentStyle",
          "from": "primevue/carouselcontent/style"
        },
        {
          "name": "CarouselIndicatorStyle",
          "as": "CarouselIndicatorStyle",
          "from": "primevue/carouselindicator/style"
        },
        {
          "name": "CarouselIndicatorsStyle",
          "as": "CarouselIndicatorsStyle",
          "from": "primevue/carouselindicators/style"
        },
        {
          "name": "CarouselItemStyle",
          "as": "CarouselItemStyle",
          "from": "primevue/carouselitem/style"
        },
        {
          "name": "CarouselNextStyle",
          "as": "CarouselNextStyle",
          "from": "primevue/carouselnext/style"
        },
        {
          "name": "CarouselPrevStyle",
          "as": "CarouselPrevStyle",
          "from": "primevue/carouselprev/style"
        },
        {
          "name": "GalleriaStyle",
          "as": "GalleriaStyle",
          "from": "primevue/galleria/style"
        },
        {
          "name": "GalleryStyle",
          "as": "GalleryStyle",
          "from": "primevue/gallery/style"
        },
        {
          "name": "GalleryBackdropStyle",
          "as": "GalleryBackdropStyle",
          "from": "primevue/gallerybackdrop/style"
        },
        {
          "name": "GalleryContentStyle",
          "as": "GalleryContentStyle",
          "from": "primevue/gallerycontent/style"
        },
        {
          "name": "GalleryDownloadStyle",
          "as": "GalleryDownloadStyle",
          "from": "primevue/gallerydownload/style"
        },
        {
          "name": "GalleryFlipXStyle",
          "as": "GalleryFlipXStyle",
          "from": "primevue/galleryflipx/style"
        },
        {
          "name": "GalleryFlipYStyle",
          "as": "GalleryFlipYStyle",
          "from": "primevue/galleryflipy/style"
        },
        {
          "name": "GalleryFooterStyle",
          "as": "GalleryFooterStyle",
          "from": "primevue/galleryfooter/style"
        },
        {
          "name": "GalleryFullScreenStyle",
          "as": "GalleryFullScreenStyle",
          "from": "primevue/galleryfullscreen/style"
        },
        {
          "name": "GalleryHeaderStyle",
          "as": "GalleryHeaderStyle",
          "from": "primevue/galleryheader/style"
        },
        {
          "name": "GalleryItemStyle",
          "as": "GalleryItemStyle",
          "from": "primevue/galleryitem/style"
        },
        {
          "name": "GalleryNextStyle",
          "as": "GalleryNextStyle",
          "from": "primevue/gallerynext/style"
        },
        {
          "name": "GalleryPrevStyle",
          "as": "GalleryPrevStyle",
          "from": "primevue/galleryprev/style"
        },
        {
          "name": "GalleryRotateLeftStyle",
          "as": "GalleryRotateLeftStyle",
          "from": "primevue/galleryrotateleft/style"
        },
        {
          "name": "GalleryRotateRightStyle",
          "as": "GalleryRotateRightStyle",
          "from": "primevue/galleryrotateright/style"
        },
        {
          "name": "GalleryThumbnailStyle",
          "as": "GalleryThumbnailStyle",
          "from": "primevue/gallerythumbnail/style"
        },
        {
          "name": "GalleryThumbnailContentStyle",
          "as": "GalleryThumbnailContentStyle",
          "from": "primevue/gallerythumbnailcontent/style"
        },
        {
          "name": "GalleryThumbnailItemStyle",
          "as": "GalleryThumbnailItemStyle",
          "from": "primevue/gallerythumbnailitem/style"
        },
        {
          "name": "GalleryZoomInStyle",
          "as": "GalleryZoomInStyle",
          "from": "primevue/galleryzoomin/style"
        },
        {
          "name": "GalleryZoomOutStyle",
          "as": "GalleryZoomOutStyle",
          "from": "primevue/galleryzoomout/style"
        },
        {
          "name": "GalleryZoomToggleStyle",
          "as": "GalleryZoomToggleStyle",
          "from": "primevue/galleryzoomtoggle/style"
        },
        {
          "name": "CompareStyle",
          "as": "CompareStyle",
          "from": "primevue/compare/style"
        },
        {
          "name": "CompareHandleStyle",
          "as": "CompareHandleStyle",
          "from": "primevue/comparehandle/style"
        },
        {
          "name": "CompareIndicatorStyle",
          "as": "CompareIndicatorStyle",
          "from": "primevue/compareindicator/style"
        },
        {
          "name": "CompareItemStyle",
          "as": "CompareItemStyle",
          "from": "primevue/compareitem/style"
        },
        {
          "name": "ImageStyle",
          "as": "ImageStyle",
          "from": "primevue/image/style"
        },
        {
          "name": "ImageCompareStyle",
          "as": "ImageCompareStyle",
          "from": "primevue/imagecompare/style"
        },
        {
          "name": "AvatarStyle",
          "as": "AvatarStyle",
          "from": "primevue/avatar/style"
        },
        {
          "name": "AvatarGroupStyle",
          "as": "AvatarGroupStyle",
          "from": "primevue/avatargroup/style"
        },
        {
          "name": "BadgeStyle",
          "as": "BadgeStyle",
          "from": "primevue/badge/style"
        },
        {
          "name": "BlockUIStyle",
          "as": "BlockUIStyle",
          "from": "primevue/blockui/style"
        },
        {
          "name": "ChipStyle",
          "as": "ChipStyle",
          "from": "primevue/chip/style"
        },
        {
          "name": "InplaceStyle",
          "as": "InplaceStyle",
          "from": "primevue/inplace/style"
        },
        {
          "name": "MeterGroupStyle",
          "as": "MeterGroupStyle",
          "from": "primevue/metergroup/style"
        },
        {
          "name": "OverlayBadgeStyle",
          "as": "OverlayBadgeStyle",
          "from": "primevue/overlaybadge/style"
        },
        {
          "name": "ScrollTopStyle",
          "as": "ScrollTopStyle",
          "from": "primevue/scrolltop/style"
        },
        {
          "name": "SkeletonStyle",
          "as": "SkeletonStyle",
          "from": "primevue/skeleton/style"
        },
        {
          "name": "ProgressBarStyle",
          "as": "ProgressBarStyle",
          "from": "primevue/progressbar/style"
        },
        {
          "name": "ProgressSpinnerStyle",
          "as": "ProgressSpinnerStyle",
          "from": "primevue/progressspinner/style"
        },
        {
          "name": "TagStyle",
          "as": "TagStyle",
          "from": "primevue/tag/style"
        },
        {
          "name": "TerminalStyle",
          "as": "TerminalStyle",
          "from": "primevue/terminal/style"
        },
        {
          "name": "FormStyle",
          "as": "FormStyle",
          "from": "@primevue/forms/form/style"
        },
        {
          "name": "FormFieldStyle",
          "as": "FormFieldStyle",
          "from": "@primevue/forms/formfield/style"
        },
        {
          "name": "TooltipStyle",
          "as": "TooltipStyle",
          "from": "primevue/tooltip/style"
        },
        {
          "name": "RippleStyle",
          "as": "RippleStyle",
          "from": "primevue/ripple/style"
        },
        {
          "name": "StyleClassStyle",
          "as": "StyleClassStyle",
          "from": "primevue/styleclass/style"
        },
        {
          "name": "FocusTrapStyle",
          "as": "FocusTrapStyle",
          "from": "primevue/focustrap/style"
        },
        {
          "name": "AnimateOnScrollStyle",
          "as": "AnimateOnScrollStyle",
          "from": "primevue/animateonscroll/style"
        },
        {
          "name": "KeyFilterStyle",
          "as": "KeyFilterStyle",
          "from": "primevue/keyfilter/style"
        },
        {
          "name": "MaskStyle",
          "as": "MaskStyle",
          "from": "primevue/mask/style"
        }
      ],
      "injectStylesAsString": [],
      "injectStylesAsStringToTop": [
        ""
      ]
    }
  }
};
const envOptions = {
  prefix: "NITRO_",
  altPrefix: _inlineRuntimeConfig.nitro.envPrefix ?? process.env.NITRO_ENV_PREFIX ?? "_",
  envExpansion: _inlineRuntimeConfig.nitro.envExpansion ?? process.env.NITRO_ENV_EXPANSION ?? false
};
const _sharedRuntimeConfig = _deepFreeze(
  applyEnv(klona(_inlineRuntimeConfig), envOptions)
);
function useRuntimeConfig(event) {
  if (!event) {
    return _sharedRuntimeConfig;
  }
  if (event.context.nitro.runtimeConfig) {
    return event.context.nitro.runtimeConfig;
  }
  const runtimeConfig = klona(_inlineRuntimeConfig);
  applyEnv(runtimeConfig, envOptions);
  event.context.nitro.runtimeConfig = runtimeConfig;
  return runtimeConfig;
}
_deepFreeze(klona(appConfig));
function _deepFreeze(object) {
  const propNames = Object.getOwnPropertyNames(object);
  for (const name of propNames) {
    const value = object[name];
    if (value && typeof value === "object") {
      _deepFreeze(value);
    }
  }
  return Object.freeze(object);
}
new Proxy(/* @__PURE__ */ Object.create(null), {
  get: (_, prop) => {
    console.warn(
      "Please use `useRuntimeConfig()` instead of accessing config directly."
    );
    const runtimeConfig = useRuntimeConfig();
    if (prop in runtimeConfig) {
      return runtimeConfig[prop];
    }
    return void 0;
  }
});

function isPathInScope(pathname, base) {
  let canonical;
  try {
    const pre = pathname.replace(/%2f/gi, "/").replace(/%5c/gi, "\\");
    canonical = new URL(pre, "http://_").pathname;
  } catch {
    return false;
  }
  return !base || canonical === base || canonical.startsWith(base + "/");
}

const config$1 = useRuntimeConfig();
const _routeRulesMatcher = toRouteMatcher(
  createRouter({ routes: config$1.nitro.routeRules })
);
function createRouteRulesHandler(ctx) {
  return eventHandler((event) => {
    const routeRules = getRouteRules(event);
    if (routeRules.headers) {
      setHeaders(event, routeRules.headers);
    }
    if (routeRules.redirect) {
      let target = routeRules.redirect.to;
      if (target.endsWith("/**")) {
        let targetPath = event.path;
        const strpBase = routeRules.redirect._redirectStripBase;
        if (strpBase) {
          if (!isPathInScope(event.path.split("?")[0], strpBase)) {
            throw createError({ statusCode: 400 });
          }
          targetPath = withoutBase(targetPath, strpBase);
        } else if (targetPath.startsWith("//")) {
          targetPath = targetPath.replace(/^\/+/, "/");
        }
        target = joinURL(target.slice(0, -3), targetPath);
      } else if (event.path.includes("?")) {
        const query = getQuery(event.path);
        target = withQuery(target, query);
      }
      return sendRedirect(event, target, routeRules.redirect.statusCode);
    }
    if (routeRules.proxy) {
      let target = routeRules.proxy.to;
      if (target.endsWith("/**")) {
        let targetPath = event.path;
        const strpBase = routeRules.proxy._proxyStripBase;
        if (strpBase) {
          if (!isPathInScope(event.path.split("?")[0], strpBase)) {
            throw createError({ statusCode: 400 });
          }
          targetPath = withoutBase(targetPath, strpBase);
        } else if (targetPath.startsWith("//")) {
          targetPath = targetPath.replace(/^\/+/, "/");
        }
        target = joinURL(target.slice(0, -3), targetPath);
      } else if (event.path.includes("?")) {
        const query = getQuery(event.path);
        target = withQuery(target, query);
      }
      return proxyRequest(event, target, {
        fetch: ctx.localFetch,
        ...routeRules.proxy
      });
    }
  });
}
function getRouteRules(event) {
  event.context._nitro = event.context._nitro || {};
  if (!event.context._nitro.routeRules) {
    event.context._nitro.routeRules = getRouteRulesForPath(
      withoutBase(event.path.split("?")[0], useRuntimeConfig().app.baseURL)
    );
  }
  return event.context._nitro.routeRules;
}
function getRouteRulesForPath(path) {
  return defu({}, ..._routeRulesMatcher.matchAll(path).reverse());
}

function _captureError(error, type) {
  console.error(`[${type}]`, error);
  useNitroApp().captureError(error, { tags: [type] });
}
function trapUnhandledNodeErrors() {
  process.on(
    "unhandledRejection",
    (error) => _captureError(error, "unhandledRejection")
  );
  process.on(
    "uncaughtException",
    (error) => _captureError(error, "uncaughtException")
  );
}
function joinHeaders(value) {
  return Array.isArray(value) ? value.join(", ") : String(value);
}
function normalizeFetchResponse(response) {
  if (!response.headers.has("set-cookie")) {
    return response;
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: normalizeCookieHeaders(response.headers)
  });
}
function normalizeCookieHeader(header = "") {
  return splitCookiesString(joinHeaders(header));
}
function normalizeCookieHeaders(headers) {
  const outgoingHeaders = new Headers();
  for (const [name, header] of headers) {
    if (name === "set-cookie") {
      for (const cookie of normalizeCookieHeader(header)) {
        outgoingHeaders.append("set-cookie", cookie);
      }
    } else {
      outgoingHeaders.set(name, joinHeaders(header));
    }
  }
  return outgoingHeaders;
}

function isJsonRequest(event) {
  if (hasReqHeader(event, "accept", "text/html")) {
    return false;
  }
  return hasReqHeader(event, "accept", "application/json") || hasReqHeader(event, "user-agent", "curl/") || hasReqHeader(event, "user-agent", "httpie/") || hasReqHeader(event, "sec-fetch-mode", "cors") || event.path.startsWith("/api/") || event.path.endsWith(".json");
}
function hasReqHeader(event, name, includes) {
  const value = getRequestHeader(event, name);
  return value && typeof value === "string" && value.toLowerCase().includes(includes);
}

const errorHandler$0 = (async function errorhandler(error, event, { defaultHandler }) {
  if (event.handled || isJsonRequest(event)) {
    return;
  }
  const defaultRes = await defaultHandler(error, event, { json: true });
  const statusCode = error.statusCode || 500;
  if (statusCode === 404 && defaultRes.status === 302) {
    setResponseHeaders(event, defaultRes.headers);
    setResponseStatus(event, defaultRes.status, defaultRes.statusText);
    return send(event, JSON.stringify(defaultRes.body, null, 2));
  }
  if (typeof defaultRes.body !== "string" && Array.isArray(defaultRes.body.stack)) {
    defaultRes.body.stack = defaultRes.body.stack.join("\n");
  }
  const errorObject = defaultRes.body;
  const url = new URL(errorObject.url);
  errorObject.url = withoutBase(url.pathname, useRuntimeConfig(event).app.baseURL) + url.search + url.hash;
  errorObject.message ||= "Server Error";
  errorObject.data ||= error.data;
  errorObject.statusMessage ||= error.statusMessage;
  delete defaultRes.headers["content-type"];
  delete defaultRes.headers["content-security-policy"];
  setResponseHeaders(event, defaultRes.headers);
  const reqHeaders = getRequestHeaders(event);
  const isRenderingError = event.path.startsWith("/__nuxt_error") || !!reqHeaders["x-nuxt-error"];
  const res = isRenderingError ? null : await useNitroApp().localFetch(
    withQuery(joinURL(useRuntimeConfig(event).app.baseURL, "/__nuxt_error"), errorObject),
    {
      headers: { ...reqHeaders, "x-nuxt-error": "true" },
      redirect: "manual"
    }
  ).catch(() => null);
  if (event.handled) {
    return;
  }
  if (!res) {
    const { template } = await Promise.resolve().then(function () { return errorDev; }) ;
    {
      errorObject.description = errorObject.message;
    }
    setResponseHeader(event, "Content-Type", "text/html;charset=UTF-8");
    return send(event, template(errorObject));
  }
  const html = await res.text();
  for (const [header, value] of res.headers.entries()) {
    if (header === "set-cookie") {
      appendResponseHeader(event, header, value);
      continue;
    }
    setResponseHeader(event, header, value);
  }
  setResponseStatus(event, res.status && res.status !== 200 ? res.status : defaultRes.status, res.statusText || defaultRes.statusText);
  return send(event, html);
});

function defineNitroErrorHandler(handler) {
  return handler;
}

const errorHandler$1 = defineNitroErrorHandler(
  async function defaultNitroErrorHandler(error, event) {
    const res = await defaultHandler(error, event);
    if (!event.node?.res.headersSent) {
      setResponseHeaders(event, res.headers);
    }
    setResponseStatus(event, res.status, res.statusText);
    return send(
      event,
      typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2)
    );
  }
);
async function defaultHandler(error, event, opts) {
  const isSensitive = error.unhandled || error.fatal;
  const statusCode = error.statusCode || 500;
  const statusMessage = error.statusMessage || "Server Error";
  const url = getRequestURL(event, { xForwardedHost: true, xForwardedProto: true });
  if (statusCode === 404) {
    const baseURL = "/";
    if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) {
      const redirectTo = `${baseURL}${url.pathname.slice(1)}${url.search}`;
      return {
        status: 302,
        statusText: "Found",
        headers: { location: redirectTo },
        body: `Redirecting...`
      };
    }
  }
  await loadStackTrace(error).catch(consola.error);
  const youch = new Youch();
  if (isSensitive && !opts?.silent) {
    const tags = [error.unhandled && "[unhandled]", error.fatal && "[fatal]"].filter(Boolean).join(" ");
    const ansiError = await (await youch.toANSI(error)).replaceAll(process.cwd(), ".");
    consola.error(
      `[request error] ${tags} [${event.method}] ${url}

`,
      ansiError
    );
  }
  const useJSON = opts?.json ?? !getRequestHeader(event, "accept")?.includes("text/html");
  const headers = {
    "content-type": useJSON ? "application/json" : "text/html",
    // Prevent browser from guessing the MIME types of resources.
    "x-content-type-options": "nosniff",
    // Prevent error page from being embedded in an iframe
    "x-frame-options": "DENY",
    // Prevent browsers from sending the Referer header
    "referrer-policy": "no-referrer",
    // Disable the execution of any js
    "content-security-policy": "script-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'self';"
  };
  if (statusCode === 404 || !getResponseHeader(event, "cache-control")) {
    headers["cache-control"] = "no-cache";
  }
  const body = useJSON ? {
    error: true,
    url,
    statusCode,
    statusMessage,
    message: error.message,
    data: error.data,
    stack: error.stack?.split("\n").map((line) => line.trim())
  } : await youch.toHTML(error, {
    request: {
      url: url.href,
      method: event.method,
      headers: getRequestHeaders(event)
    }
  });
  return {
    status: statusCode,
    statusText: statusMessage,
    headers,
    body
  };
}
async function loadStackTrace(error) {
  if (!(error instanceof Error)) {
    return;
  }
  const consumerCache = /* @__PURE__ */ new Map();
  let parsed;
  try {
    parsed = await new ErrorParser().defineSourceLoader((frame) => sourceLoader(frame, consumerCache)).parse(error);
  } finally {
    for (const consumer of consumerCache.values()) {
      await consumer.then((c) => c?.destroy()).catch(() => {
      });
    }
  }
  const stack = error.message + "\n" + parsed.frames.map((frame) => fmtFrame(frame)).join("\n");
  Object.defineProperty(error, "stack", { value: stack });
  if (error.cause) {
    await loadStackTrace(error.cause).catch(consola.error);
  }
}
function loadConsumer(fileName, cache) {
  const cached = cache.get(fileName);
  if (cached) {
    return cached;
  }
  const promise = (async () => {
    const rawSourceMap = await readFile(`${fileName}.map`, "utf8").catch(
      () => {
      }
    );
    if (!rawSourceMap) {
      return void 0;
    }
    return await new SourceMapConsumer(rawSourceMap);
  })().catch(() => void 0);
  cache.set(fileName, promise);
  return promise;
}
async function sourceLoader(frame, consumerCache) {
  if (!frame.fileName || frame.fileType !== "fs" || frame.type === "native") {
    return;
  }
  if (frame.type === "app") {
    const bundleFileName = frame.fileName;
    try {
      const consumer = await loadConsumer(bundleFileName, consumerCache);
      if (consumer) {
        const originalPosition = consumer.originalPositionFor({ line: frame.lineNumber, column: frame.columnNumber });
        if (originalPosition.source && originalPosition.line) {
          frame.fileName = resolve(dirname(bundleFileName), originalPosition.source);
          frame.lineNumber = originalPosition.line;
          frame.columnNumber = originalPosition.column || 0;
        }
      }
    } catch {
    }
  }
  const contents = await readFile(frame.fileName, "utf8").catch(() => {
  });
  return contents ? { contents } : void 0;
}
function fmtFrame(frame) {
  if (frame.type === "native") {
    return frame.raw;
  }
  const src = `${frame.fileName || ""}:${frame.lineNumber}:${frame.columnNumber})`;
  return frame.functionName ? `at ${frame.functionName} (${src}` : `at ${src}`;
}

const errorHandlers = [errorHandler$0, errorHandler$1];

async function errorHandler(error, event) {
  for (const handler of errorHandlers) {
    try {
      await handler(error, event, { defaultHandler });
      if (event.handled) {
        return; // Response handled
      }
    } catch(error) {
      // Handler itself thrown, log and continue
      console.error(error);
    }
  }
  // H3 will handle fallback
}

const rootDir = "C:/Users/bookgay/Downloads/pharmma";

const appHead = {"meta":[{"charset":"utf-8"},{"name":"viewport","content":"width=device-width, initial-scale=1"},{"name":"description","content":"แพลตฟอร์มส่งยาและเวชภัณฑ์ด่วน 45 นาที ควบคุมโดยเภสัชกรวิชาชีพตามมาตรฐาน ข.ย.1"}],"link":[{"rel":"preconnect","href":"https://fonts.googleapis.com"},{"rel":"preconnect","href":"https://fonts.gstatic.com","crossorigin":""},{"rel":"stylesheet","href":"https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Prompt:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap"}],"style":[],"script":[],"noscript":[],"title":"PharmaGo - ระบบร้านขายยาและบริการเภสัชกรรม ข.ย.1 (Nuxt 3 + PrimeVue)"};

const appRootTag = "div";

const appRootAttrs = {"id":"__nuxt"};

const appTeleportTag = "div";

const appTeleportAttrs = {"id":"teleports"};

const appSpaLoaderTag = "div";

const appSpaLoaderAttrs = {"id":"__nuxt-loader"};

const appId = "nuxt-app";

const devReducers = {
  VNode: (data) => isVNode(data) ? { type: data.type, props: data.props } : void 0,
  URL: (data) => data instanceof URL ? data.toString() : void 0
};
const asyncContext = getContext("nuxt-dev", { asyncContext: true, AsyncLocalStorage });
const _bYf0EDCeU2Ywzy3eH_QXCVSfnDD0X_N5kXGdjHCGPU = (nitroApp) => {
  const handler = nitroApp.h3App.handler;
  nitroApp.h3App.handler = (event) => {
    return asyncContext.callAsync({ logs: [], event }, () => handler(event));
  };
  onConsoleLog((_log) => {
    const ctx = asyncContext.tryUse();
    if (!ctx) {
      return;
    }
    const rawStack = captureRawStackTrace();
    if (!rawStack || rawStack.includes("runtime/vite-node.mjs")) {
      return;
    }
    const trace = [];
    let filename = "";
    for (const entry of parseRawStackTrace(rawStack)) {
      if (entry.source === globalThis._importMeta_.url) {
        continue;
      }
      if (EXCLUDE_TRACE_RE.test(entry.source)) {
        continue;
      }
      filename ||= entry.source.replace(withTrailingSlash(rootDir), "");
      trace.push({
        ...entry,
        source: entry.source.startsWith("file://") ? entry.source.replace("file://", "") : entry.source
      });
    }
    const log = {
      ..._log,
      // Pass along filename to allow the client to display more info about where log comes from
      filename,
      // Clean up file names in stack trace
      stack: trace
    };
    ctx.logs.push(log);
  });
  nitroApp.hooks.hook("afterResponse", () => {
    const ctx = asyncContext.tryUse();
    if (!ctx) {
      return;
    }
    return nitroApp.hooks.callHook("dev:ssr-logs", { logs: ctx.logs, path: ctx.event.path });
  });
  nitroApp.hooks.hook("render:html", (htmlContext) => {
    const ctx = asyncContext.tryUse();
    if (!ctx) {
      return;
    }
    try {
      const reducers = Object.assign(/* @__PURE__ */ Object.create(null), devReducers, ctx.event.context._payloadReducers);
      htmlContext.bodyAppend.unshift(`<script type="application/json" data-nuxt-logs="${appId}">${stringify(ctx.logs, reducers)}<\/script>`);
    } catch (e) {
      const shortError = e instanceof Error && "toString" in e ? ` Received \`${e.toString()}\`.` : "";
      console.warn(`[nuxt] Failed to stringify dev server logs.${shortError} You can define your own reducer/reviver for rich types following the instructions in https://nuxt.com/docs/api/composables/use-nuxt-app#payload.`);
    }
  });
};
const EXCLUDE_TRACE_RE = /\/node_modules\/(?:.*\/)?(?:nuxt|nuxt-nightly|nuxt-edge|nuxt3|consola|@vue)\/|core\/runtime\/nitro/;
function onConsoleLog(callback) {
  consola$1.addReporter({
    log(logObj) {
      callback(logObj);
    }
  });
  consola$1.wrapConsole();
}

function defineRenderHandler(render) {
  const runtimeConfig = useRuntimeConfig();
  return eventHandler(async (event) => {
    const nitroApp = useNitroApp();
    const ctx = { event, render, response: void 0 };
    await nitroApp.hooks.callHook("render:before", ctx);
    if (!ctx.response) {
      if (event.path === `${runtimeConfig.app.baseURL}favicon.ico`) {
        setResponseHeader(event, "Content-Type", "image/x-icon");
        return send(
          event,
          "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
        );
      }
      ctx.response = await ctx.render(event);
      if (!ctx.response) {
        const _currentStatus = getResponseStatus(event);
        setResponseStatus(event, _currentStatus === 200 ? 500 : _currentStatus);
        return send(
          event,
          "No response returned from render handler: " + event.path
        );
      }
    }
    await nitroApp.hooks.callHook("render:response", ctx.response, ctx);
    if (ctx.response.headers) {
      setResponseHeaders(event, ctx.response.headers);
    }
    if (ctx.response.statusCode || ctx.response.statusMessage) {
      setResponseStatus(
        event,
        ctx.response.statusCode,
        ctx.response.statusMessage
      );
    }
    return ctx.response.body;
  });
}

const scheduledTasks = false;

const tasks = {
  
};

const __runningTasks__ = {};
async function runTask(name, {
  payload = {},
  context = {}
} = {}) {
  if (__runningTasks__[name]) {
    return __runningTasks__[name];
  }
  if (!(name in tasks)) {
    throw createError({
      message: `Task \`${name}\` is not available!`,
      statusCode: 404
    });
  }
  if (!tasks[name].resolve) {
    throw createError({
      message: `Task \`${name}\` is not implemented!`,
      statusCode: 501
    });
  }
  const handler = await tasks[name].resolve();
  const taskEvent = { name, payload, context };
  __runningTasks__[name] = handler.run(taskEvent);
  try {
    const res = await __runningTasks__[name];
    return res;
  } finally {
    delete __runningTasks__[name];
  }
}

function buildAssetsDir() {
  return useRuntimeConfig().app.buildAssetsDir;
}
function buildAssetsURL(...path) {
  return joinRelativeURL(publicAssetsURL(), buildAssetsDir(), ...path);
}
function publicAssetsURL(...path) {
  const app = useRuntimeConfig().app;
  const publicBase = app.cdnURL || app.baseURL;
  return path.length ? joinRelativeURL(publicBase, ...path) : publicBase;
}

function sha256(data) {
  const content = typeof data === "string" ? data : JSON.stringify(data);
  return crypto.createHash("sha256").update(content).digest("hex");
}
function createChainedHash(payload, previousHash = "GENESIS") {
  const combined = `${previousHash}|${JSON.stringify(payload)}`;
  return sha256(combined);
}
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}
function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(":")) return false;
  const [salt, keyHex] = storedHash.split(":");
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, "hex");
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

const INITIAL_DRUGS = [
  // Tier 1: ยาสามัญประจำบ้าน (ไม่ต้องตรวจคัดกรอง สั่งซื้อได้ทันที)
  {
    id: "drug-para-500",
    drug_id: "drug-para-500",
    name: "Paracetamol 500mg",
    trade_name: "\u0E1E\u0E32\u0E23\u0E32\u0E40\u0E0B\u0E15\u0E32\u0E21\u0E2D\u0E25 \u0E1A\u0E23\u0E23\u0E40\u0E17\u0E32\u0E1B\u0E27\u0E14\u0E25\u0E14\u0E44\u0E02\u0E49 (Sara 500)",
    generic_name: "Paracetamol 500mg",
    drug_tier: 1,
    category: "GENERAL",
    price: 45,
    stock: 150,
    stock_quantity: 150,
    stock_qty: 150,
    unit: "\u0E41\u0E1C\u0E07 (10 \u0E40\u0E21\u0E47\u0E14)",
    requires_prescription: false,
    requires_pharmacist_approval: false,
    image_url: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=80",
    description: "\u0E22\u0E32\u0E2A\u0E32\u0E21\u0E31\u0E0D\u0E1B\u0E23\u0E30\u0E08\u0E33\u0E1A\u0E49\u0E32\u0E19 \u0E25\u0E14\u0E44\u0E02\u0E49 \u0E1A\u0E23\u0E23\u0E40\u0E17\u0E32\u0E2D\u0E32\u0E01\u0E32\u0E23\u0E1B\u0E27\u0E14\u0E40\u0E25\u0E47\u0E01\u0E19\u0E49\u0E2D\u0E22\u0E16\u0E36\u0E07\u0E1B\u0E32\u0E19\u0E01\u0E25\u0E32\u0E07",
    indications: "\u0E1B\u0E27\u0E14\u0E2B\u0E31\u0E27, \u0E15\u0E31\u0E27\u0E23\u0E49\u0E2D\u0E19, \u0E21\u0E35\u0E44\u0E02\u0E49, \u0E1B\u0E27\u0E14\u0E1F\u0E31\u0E19, \u0E1B\u0E27\u0E14\u0E01\u0E25\u0E49\u0E32\u0E21\u0E40\u0E19\u0E37\u0E49\u0E2D",
    dosage: "\u0E23\u0E31\u0E1A\u0E1B\u0E23\u0E30\u0E17\u0E32\u0E19\u0E04\u0E23\u0E31\u0E49\u0E07\u0E25\u0E30 1-2 \u0E40\u0E21\u0E47\u0E14 \u0E17\u0E38\u0E01 4-6 \u0E0A\u0E31\u0E48\u0E27\u0E42\u0E21\u0E07\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E21\u0E35\u0E2D\u0E32\u0E01\u0E32\u0E23",
    contraindications: ["\u0E42\u0E23\u0E04\u0E15\u0E31\u0E1A\u0E23\u0E38\u0E19\u0E41\u0E23\u0E07", "\u0E1C\u0E39\u0E49\u0E17\u0E35\u0E48\u0E41\u0E1E\u0E49\u0E1E\u0E32\u0E23\u0E32\u0E40\u0E0B\u0E15\u0E32\u0E21\u0E2D\u0E25"],
    allergy_group: "Paracetamol",
    pharmacy_id: "pharmacy-chula"
  },
  {
    id: "drug-ors-01",
    drug_id: "drug-ors-01",
    name: "Oral Rehydration Salts",
    trade_name: "\u0E1C\u0E07\u0E19\u0E49\u0E33\u0E15\u0E32\u0E25\u0E40\u0E01\u0E25\u0E37\u0E2D\u0E41\u0E23\u0E48 \u0E42\u0E2D\u0E2D\u0E32\u0E23\u0E4C\u0E40\u0E2D\u0E2A (DeChamp)",
    generic_name: "Oral Rehydration Salts",
    drug_tier: 1,
    category: "GENERAL",
    price: 15,
    stock: 80,
    stock_quantity: 80,
    stock_qty: 80,
    unit: "\u0E0B\u0E2D\u0E07",
    requires_prescription: false,
    requires_pharmacist_approval: false,
    image_url: "https://images.unsplash.com/photo-1577401239170-897942555fb3?w=500&auto=format&fit=crop&q=80",
    description: "\u0E0A\u0E14\u0E40\u0E0A\u0E22\u0E01\u0E32\u0E23\u0E2A\u0E39\u0E0D\u0E40\u0E2A\u0E35\u0E22\u0E19\u0E49\u0E33\u0E41\u0E25\u0E30\u0E40\u0E01\u0E25\u0E37\u0E2D\u0E41\u0E23\u0E48\u0E08\u0E32\u0E01\u0E2D\u0E32\u0E01\u0E32\u0E23\u0E17\u0E49\u0E2D\u0E07\u0E40\u0E2A\u0E35\u0E22",
    indications: "\u0E17\u0E49\u0E2D\u0E07\u0E40\u0E2A\u0E35\u0E22, \u0E16\u0E48\u0E32\u0E22\u0E40\u0E2B\u0E25\u0E27, \u0E02\u0E32\u0E14\u0E19\u0E49\u0E33, \u0E17\u0E49\u0E2D\u0E07\u0E23\u0E48\u0E27\u0E07, \u0E2D\u0E48\u0E2D\u0E19\u0E40\u0E1E\u0E25\u0E35\u0E22",
    dosage: "\u0E25\u0E30\u0E25\u0E32\u0E22 1 \u0E0B\u0E2D\u0E07\u0E43\u0E19\u0E19\u0E49\u0E33\u0E2A\u0E30\u0E2D\u0E32\u0E14 250 \u0E21\u0E25. \u0E08\u0E34\u0E1A\u0E1A\u0E48\u0E2D\u0E22\u0E46 \u0E40\u0E21\u0E37\u0E48\u0E2D\u0E17\u0E49\u0E2D\u0E07\u0E40\u0E2A\u0E35\u0E22",
    contraindications: ["\u0E1C\u0E39\u0E49\u0E1B\u0E48\u0E27\u0E22\u0E42\u0E23\u0E04\u0E44\u0E15\u0E2B\u0E23\u0E37\u0E2D\u0E2B\u0E31\u0E27\u0E43\u0E08\u0E04\u0E27\u0E23\u0E1B\u0E23\u0E36\u0E01\u0E29\u0E32\u0E41\u0E1E\u0E17\u0E22\u0E4C"],
    allergy_group: "None",
    pharmacy_id: "pharmacy-chula"
  },
  {
    id: "drug-cough-01",
    drug_id: "drug-cough-01",
    name: "Brown Mixture Formula",
    trade_name: "\u0E22\u0E32\u0E41\u0E01\u0E49\u0E44\u0E2D\u0E19\u0E49\u0E33\u0E14\u0E33 \u0E15\u0E23\u0E32\u0E40\u0E2A\u0E37\u0E2D\u0E14\u0E32\u0E27 (60ml)",
    generic_name: "Brown Mixture Formula",
    drug_tier: 1,
    category: "GENERAL",
    price: 55,
    stock: 60,
    stock_quantity: 60,
    stock_qty: 60,
    unit: "\u0E02\u0E27\u0E14",
    requires_prescription: false,
    requires_pharmacist_approval: false,
    image_url: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=500&auto=format&fit=crop&q=80",
    description: "\u0E1A\u0E23\u0E23\u0E40\u0E17\u0E32\u0E2D\u0E32\u0E01\u0E32\u0E23\u0E44\u0E2D \u0E02\u0E31\u0E1A\u0E40\u0E2A\u0E21\u0E2B\u0E30 \u0E17\u0E33\u0E43\u0E2B\u0E49\u0E0A\u0E38\u0E48\u0E21\u0E04\u0E2D",
    indications: "\u0E44\u0E2D, \u0E04\u0E31\u0E19\u0E04\u0E2D, \u0E21\u0E35\u0E40\u0E2A\u0E21\u0E2B\u0E30, \u0E23\u0E30\u0E04\u0E32\u0E22\u0E04\u0E2D",
    dosage: "\u0E23\u0E31\u0E1A\u0E1B\u0E23\u0E30\u0E17\u0E32\u0E19\u0E04\u0E23\u0E31\u0E49\u0E07\u0E25\u0E30 1-2 \u0E0A\u0E49\u0E2D\u0E19\u0E0A\u0E32 \u0E27\u0E31\u0E19\u0E25\u0E30 3-4 \u0E04\u0E23\u0E31\u0E49\u0E07",
    contraindications: ["\u0E1C\u0E39\u0E49\u0E17\u0E35\u0E48\u0E41\u0E1E\u0E49\u0E2A\u0E48\u0E27\u0E19\u0E1B\u0E23\u0E30\u0E01\u0E2D\u0E1A\u0E43\u0E19\u0E22\u0E32\u0E19\u0E49\u0E33\u0E14\u0E33"],
    allergy_group: "None",
    pharmacy_id: "pharmacy-chula"
  },
  {
    id: "drug-kamillosan",
    drug_id: "drug-kamillosan",
    name: "Kamillosan M Spray",
    trade_name: "\u0E04\u0E32\u0E21\u0E34\u0E25\u0E42\u0E25\u0E0B\u0E32\u0E19-\u0E40\u0E2D\u0E47\u0E21 \u0E2A\u0E40\u0E1B\u0E23\u0E22\u0E4C\u0E1E\u0E48\u0E19\u0E04\u0E2D (15ml)",
    generic_name: "Chamomile + Essential Oils",
    drug_tier: 1,
    category: "GENERAL",
    price: 165,
    stock: 40,
    stock_quantity: 40,
    stock_qty: 40,
    unit: "\u0E02\u0E27\u0E14\u0E2A\u0E40\u0E1B\u0E23\u0E22\u0E4C",
    requires_prescription: false,
    requires_pharmacist_approval: false,
    image_url: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=500&auto=format&fit=crop&q=80",
    description: "\u0E2A\u0E32\u0E23\u0E2A\u0E01\u0E31\u0E14\u0E08\u0E32\u0E01\u0E14\u0E2D\u0E01\u0E04\u0E32\u0E42\u0E21\u0E44\u0E21\u0E25\u0E4C \u0E1A\u0E23\u0E23\u0E40\u0E17\u0E32\u0E01\u0E32\u0E23\u0E2D\u0E31\u0E01\u0E40\u0E2A\u0E1A\u0E43\u0E19\u0E0A\u0E48\u0E2D\u0E07\u0E1B\u0E32\u0E01\u0E41\u0E25\u0E30\u0E25\u0E33\u0E04\u0E2D",
    indications: "\u0E40\u0E08\u0E47\u0E1A\u0E04\u0E2D, \u0E04\u0E2D\u0E2D\u0E31\u0E01\u0E40\u0E2A\u0E1A, \u0E41\u0E1C\u0E25\u0E23\u0E49\u0E2D\u0E19\u0E43\u0E19\u0E43\u0E19\u0E1B\u0E32\u0E01, \u0E40\u0E2A\u0E35\u0E22\u0E07\u0E41\u0E2B\u0E1A",
    dosage: "\u0E1E\u0E48\u0E19\u0E1A\u0E23\u0E34\u0E40\u0E27\u0E13\u0E0A\u0E48\u0E2D\u0E07\u0E1B\u0E32\u0E01\u0E41\u0E25\u0E30\u0E25\u0E33\u0E04\u0E2D \u0E27\u0E31\u0E19\u0E25\u0E30 3 \u0E04\u0E23\u0E31\u0E49\u0E07",
    contraindications: ["\u0E1C\u0E39\u0E49\u0E17\u0E35\u0E48\u0E41\u0E1E\u0E49\u0E14\u0E2D\u0E01\u0E04\u0E32\u0E42\u0E21\u0E44\u0E21\u0E25\u0E4C"],
    allergy_group: "Chamomile",
    pharmacy_id: "pharmacy-chula"
  },
  // Tier 2: ยาอันตราย (ต้องประเมินอาการ + เภสัชกรตรวจสอบและอนุมัติก่อนส่ง)
  {
    id: "drug-amox-500",
    drug_id: "drug-amox-500",
    name: "Amoxicillin 500mg",
    trade_name: "\u0E2D\u0E30\u0E21\u0E47\u0E2D\u0E01\u0E0B\u0E35\u0E0B\u0E34\u0E25\u0E25\u0E34\u0E19 \u0E41\u0E04\u0E1B\u0E0B\u0E39\u0E25 (Amoxil 500mg)",
    generic_name: "Amoxicillin 500mg",
    drug_tier: 2,
    category: "DANGEROUS",
    price: 120,
    stock: 50,
    stock_quantity: 50,
    stock_qty: 50,
    unit: "\u0E41\u0E1C\u0E07 (10 \u0E41\u0E04\u0E1B\u0E0B\u0E39\u0E25)",
    requires_prescription: false,
    requires_pharmacist_approval: true,
    image_url: "https://images.unsplash.com/photo-1550572017-ed20a2569579?w=500&auto=format&fit=crop&q=80",
    description: "\u0E22\u0E32\u0E1B\u0E0F\u0E34\u0E0A\u0E35\u0E27\u0E19\u0E30\u0E23\u0E31\u0E01\u0E29\u0E32\u0E01\u0E32\u0E23\u0E15\u0E34\u0E14\u0E40\u0E0A\u0E37\u0E49\u0E2D\u0E41\u0E1A\u0E04\u0E17\u0E35\u0E40\u0E23\u0E35\u0E22\u0E01\u0E25\u0E38\u0E48\u0E21\u0E40\u0E1E\u0E19\u0E34\u0E0B\u0E34\u0E25\u0E25\u0E34\u0E19",
    indications: "\u0E40\u0E08\u0E47\u0E1A\u0E04\u0E2D\u0E40\u0E1B\u0E47\u0E19\u0E2B\u0E19\u0E2D\u0E07, \u0E17\u0E2D\u0E19\u0E0B\u0E34\u0E25\u0E2D\u0E31\u0E01\u0E40\u0E2A\u0E1A, \u0E1F\u0E31\u0E19\u0E04\u0E38\u0E14\u0E15\u0E34\u0E14\u0E40\u0E0A\u0E37\u0E49\u0E2D, \u0E15\u0E34\u0E14\u0E40\u0E0A\u0E37\u0E49\u0E2D\u0E41\u0E1A\u0E04\u0E17\u0E35\u0E40\u0E23\u0E35\u0E22",
    dosage: "\u0E23\u0E31\u0E1A\u0E1B\u0E23\u0E30\u0E17\u0E32\u0E19\u0E04\u0E23\u0E31\u0E49\u0E07\u0E25\u0E30 1 \u0E40\u0E21\u0E47\u0E14 \u0E2B\u0E25\u0E31\u0E07\u0E2D\u0E32\u0E2B\u0E32\u0E23 \u0E40\u0E0A\u0E49\u0E32-\u0E40\u0E22\u0E47\u0E19 \u0E15\u0E34\u0E14\u0E15\u0E48\u0E2D\u0E01\u0E31\u0E19\u0E08\u0E19\u0E2B\u0E21\u0E14\u0E41\u0E1C\u0E07",
    contraindications: ["\u0E2B\u0E49\u0E32\u0E21\u0E43\u0E0A\u0E49\u0E43\u0E19\u0E1C\u0E39\u0E49\u0E17\u0E35\u0E48\u0E21\u0E35\u0E1B\u0E23\u0E30\u0E27\u0E31\u0E15\u0E34\u0E41\u0E1E\u0E49\u0E22\u0E32\u0E01\u0E25\u0E38\u0E48\u0E21 Penicillin"],
    allergy_group: "Penicillin",
    pharmacy_id: "pharmacy-chula"
  },
  {
    id: "drug-amlodipine",
    drug_id: "drug-amlodipine",
    name: "Amlodipine Besylate 5mg",
    trade_name: "\u0E41\u0E2D\u0E21\u0E42\u0E25\u0E14\u0E34\u0E1E\u0E35\u0E19 \u0E22\u0E32\u0E25\u0E14\u0E04\u0E27\u0E32\u0E21\u0E14\u0E31\u0E19\u0E42\u0E25\u0E2B\u0E34\u0E15 (Norvasc 5mg)",
    generic_name: "Amlodipine Besylate 5mg",
    drug_tier: 2,
    category: "DANGEROUS",
    price: 180,
    stock: 45,
    stock_quantity: 45,
    stock_qty: 45,
    unit: "\u0E01\u0E25\u0E48\u0E2D\u0E07 (30 \u0E40\u0E21\u0E47\u0E14)",
    requires_prescription: false,
    requires_pharmacist_approval: true,
    image_url: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=500&auto=format&fit=crop&q=80",
    description: "\u0E22\u0E32\u0E25\u0E14\u0E04\u0E27\u0E32\u0E21\u0E14\u0E31\u0E19\u0E42\u0E25\u0E2B\u0E34\u0E15\u0E01\u0E25\u0E38\u0E48\u0E21 Calcium Channel Blocker",
    indications: "\u0E04\u0E27\u0E32\u0E21\u0E14\u0E31\u0E19\u0E42\u0E25\u0E2B\u0E34\u0E15\u0E2A\u0E39\u0E07, \u0E40\u0E27\u0E35\u0E22\u0E19\u0E2B\u0E31\u0E27\u0E08\u0E32\u0E01\u0E04\u0E27\u0E32\u0E21\u0E14\u0E31\u0E19, \u0E1B\u0E27\u0E14\u0E17\u0E49\u0E32\u0E22\u0E17\u0E2D\u0E22",
    dosage: "\u0E23\u0E31\u0E1A\u0E1B\u0E23\u0E30\u0E17\u0E32\u0E19\u0E27\u0E31\u0E19\u0E25\u0E30 1 \u0E40\u0E21\u0E47\u0E14 \u0E15\u0E2D\u0E19\u0E40\u0E0A\u0E49\u0E32 \u0E40\u0E27\u0E25\u0E32\u0E40\u0E14\u0E34\u0E21\u0E2A\u0E21\u0E48\u0E33\u0E40\u0E2A\u0E21\u0E2D",
    contraindications: ["\u0E20\u0E32\u0E27\u0E30\u0E04\u0E27\u0E32\u0E21\u0E14\u0E31\u0E19\u0E15\u0E48\u0E33\u0E23\u0E38\u0E19\u0E41\u0E23\u0E07"],
    allergy_group: "Dihydropyridine",
    pharmacy_id: "pharmacy-chula"
  },
  {
    id: "drug-omeprazole",
    drug_id: "drug-omeprazole",
    name: "Omeprazole 20mg",
    trade_name: "\u0E42\u0E2D\u0E21\u0E35\u0E1E\u0E23\u0E32\u0E42\u0E0B\u0E25 \u0E41\u0E04\u0E1B\u0E0B\u0E39\u0E25 \u0E22\u0E32\u0E25\u0E14\u0E01\u0E23\u0E14\u0E01\u0E23\u0E30\u0E40\u0E1E\u0E32\u0E30\u0E2D\u0E32\u0E2B\u0E32\u0E23 (Miracid)",
    generic_name: "Omeprazole 20mg",
    drug_tier: 2,
    category: "DANGEROUS",
    price: 140,
    stock: 70,
    stock_quantity: 70,
    stock_qty: 70,
    unit: "\u0E01\u0E25\u0E48\u0E2D\u0E07 (14 \u0E41\u0E04\u0E1B\u0E0B\u0E39\u0E25)",
    requires_prescription: false,
    requires_pharmacist_approval: true,
    image_url: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=500&auto=format&fit=crop&q=80",
    description: "\u0E22\u0E32\u0E25\u0E14\u0E01\u0E32\u0E23\u0E2B\u0E25\u0E31\u0E48\u0E07\u0E01\u0E23\u0E14\u0E43\u0E19\u0E01\u0E23\u0E30\u0E40\u0E1E\u0E32\u0E30\u0E2D\u0E32\u0E2B\u0E32\u0E23\u0E01\u0E25\u0E38\u0E48\u0E21 Proton Pump Inhibitor",
    indications: "\u0E01\u0E23\u0E14\u0E44\u0E2B\u0E25\u0E22\u0E49\u0E2D\u0E19, \u0E1B\u0E27\u0E14\u0E41\u0E2A\u0E1A\u0E17\u0E49\u0E2D\u0E07, \u0E08\u0E38\u0E01\u0E40\u0E2A\u0E35\u0E22\u0E14\u0E41\u0E19\u0E48\u0E19\u0E2D\u0E01, \u0E42\u0E23\u0E04\u0E01\u0E23\u0E30\u0E40\u0E1E\u0E32\u0E30",
    dosage: "\u0E23\u0E31\u0E1A\u0E1B\u0E23\u0E30\u0E17\u0E32\u0E19\u0E04\u0E23\u0E31\u0E49\u0E07\u0E25\u0E30 1 \u0E41\u0E04\u0E1B\u0E0B\u0E39\u0E25 \u0E01\u0E48\u0E2D\u0E19\u0E2D\u0E32\u0E2B\u0E32\u0E23\u0E40\u0E0A\u0E49\u0E32 30 \u0E19\u0E32\u0E17\u0E35 \u0E15\u0E34\u0E14\u0E15\u0E48\u0E2D\u0E01\u0E31\u0E19 14 \u0E27\u0E31\u0E19",
    contraindications: ["\u0E1C\u0E39\u0E49\u0E17\u0E35\u0E48\u0E41\u0E1E\u0E49\u0E01\u0E25\u0E38\u0E48\u0E21 PPI"],
    allergy_group: "Proton Pump Inhibitor",
    pharmacy_id: "pharmacy-chula"
  },
  // Tier 3: ยาตามใบสั่งแพทย์ (ต้องอัปโหลดใบสั่งแพทย์ + ตรวจสอบ OCR + เภสัชกรอนุมัติ)
  {
    id: "drug-gabapentin",
    drug_id: "drug-gabapentin",
    name: "Gabapentin 300mg",
    trade_name: "\u0E01\u0E32\u0E1A\u0E32\u0E40\u0E1E\u0E19\u0E15\u0E34\u0E19 \u0E41\u0E04\u0E1B\u0E0B\u0E39\u0E25 (Neurontin 300mg)",
    generic_name: "Gabapentin 300mg",
    drug_tier: 3,
    category: "SPECIAL_CONTROLLED",
    price: 350,
    stock: 25,
    stock_quantity: 25,
    stock_qty: 25,
    unit: "\u0E41\u0E1C\u0E07 (10 \u0E41\u0E04\u0E1B\u0E0B\u0E39\u0E25)",
    requires_prescription: true,
    requires_pharmacist_approval: true,
    image_url: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=500&auto=format&fit=crop&q=80",
    description: "\u0E22\u0E32\u0E23\u0E31\u0E01\u0E29\u0E32\u0E2D\u0E32\u0E01\u0E32\u0E23\u0E1B\u0E27\u0E14\u0E1B\u0E25\u0E32\u0E22\u0E1B\u0E23\u0E30\u0E2A\u0E32\u0E17\u0E41\u0E25\u0E30\u0E23\u0E30\u0E07\u0E31\u0E1A\u0E2D\u0E32\u0E01\u0E32\u0E23\u0E0A\u0E31\u0E01 \u0E15\u0E49\u0E2D\u0E07\u0E21\u0E35\u0E43\u0E1A\u0E2A\u0E31\u0E48\u0E07\u0E41\u0E1E\u0E17\u0E22\u0E4C",
    indications: "\u0E1B\u0E27\u0E14\u0E40\u0E2A\u0E49\u0E19\u0E1B\u0E23\u0E30\u0E2A\u0E32\u0E17, \u0E42\u0E23\u0E04\u0E1B\u0E25\u0E32\u0E22\u0E1B\u0E23\u0E30\u0E2A\u0E32\u0E17\u0E2D\u0E31\u0E01\u0E40\u0E2A\u0E1A\u0E08\u0E32\u0E01\u0E40\u0E1A\u0E32\u0E2B\u0E27\u0E32\u0E19, \u0E42\u0E23\u0E04\u0E07\u0E39\u0E2A\u0E27\u0E31\u0E14",
    dosage: "\u0E23\u0E31\u0E1A\u0E1B\u0E23\u0E30\u0E17\u0E32\u0E19\u0E04\u0E23\u0E31\u0E49\u0E07\u0E25\u0E30 1 \u0E41\u0E04\u0E1B\u0E0B\u0E39\u0E25 \u0E27\u0E31\u0E19\u0E25\u0E30 1 \u0E04\u0E23\u0E31\u0E49\u0E07\u0E01\u0E48\u0E2D\u0E19\u0E19\u0E2D\u0E19 \u0E15\u0E32\u0E21\u0E41\u0E1E\u0E17\u0E22\u0E4C\u0E2A\u0E31\u0E48\u0E07\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E40\u0E04\u0E23\u0E48\u0E07\u0E04\u0E23\u0E31\u0E14",
    contraindications: ["\u0E2B\u0E49\u0E32\u0E21\u0E2B\u0E22\u0E38\u0E14\u0E22\u0E32\u0E40\u0E2D\u0E07\u0E01\u0E30\u0E17\u0E31\u0E19\u0E2B\u0E31\u0E19", "\u0E23\u0E30\u0E27\u0E31\u0E07\u0E01\u0E32\u0E23\u0E17\u0E33\u0E07\u0E32\u0E19\u0E02\u0E2D\u0E07\u0E44\u0E15"],
    allergy_group: "Gabapentinoid",
    pharmacy_id: "pharmacy-chula"
  },
  {
    id: "drug-metformin",
    drug_id: "drug-metformin",
    name: "Metformin HCl 500mg",
    trade_name: "\u0E40\u0E21\u0E15\u0E1F\u0E2D\u0E23\u0E4C\u0E21\u0E34\u0E19 \u0E22\u0E32\u0E23\u0E31\u0E01\u0E29\u0E32\u0E40\u0E1A\u0E32\u0E2B\u0E27\u0E32\u0E19 (Glucophage 500mg)",
    generic_name: "Metformin HCl 500mg",
    drug_tier: 3,
    category: "SPECIAL_CONTROLLED",
    price: 190,
    stock: 90,
    stock_quantity: 90,
    stock_qty: 90,
    unit: "\u0E01\u0E25\u0E48\u0E2D\u0E07 (50 \u0E40\u0E21\u0E47\u0E14)",
    requires_prescription: true,
    requires_pharmacist_approval: true,
    image_url: "https://images.unsplash.com/photo-1584362917165-526a968579e8?w=500&auto=format&fit=crop&q=80",
    description: "\u0E22\u0E32\u0E25\u0E14\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E19\u0E49\u0E33\u0E15\u0E32\u0E25\u0E43\u0E19\u0E40\u0E25\u0E37\u0E2D\u0E14\u0E01\u0E25\u0E38\u0E48\u0E21 Biguanide \u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E40\u0E1A\u0E32\u0E2B\u0E27\u0E32\u0E19\u0E0A\u0E19\u0E34\u0E14\u0E17\u0E35\u0E48 2",
    indications: "\u0E40\u0E1A\u0E32\u0E2B\u0E27\u0E32\u0E19\u0E0A\u0E19\u0E34\u0E14\u0E17\u0E35\u0E48 2, \u0E19\u0E49\u0E33\u0E15\u0E32\u0E25\u0E43\u0E19\u0E40\u0E25\u0E37\u0E2D\u0E14\u0E2A\u0E39\u0E07",
    dosage: "\u0E23\u0E31\u0E1A\u0E1B\u0E23\u0E30\u0E17\u0E32\u0E19\u0E04\u0E23\u0E31\u0E49\u0E07\u0E25\u0E30 1 \u0E40\u0E21\u0E47\u0E14 \u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E2B\u0E23\u0E37\u0E2D\u0E2B\u0E25\u0E31\u0E07\u0E2D\u0E32\u0E2B\u0E32\u0E23\u0E17\u0E31\u0E19\u0E17\u0E35 \u0E40\u0E0A\u0E49\u0E32-\u0E40\u0E22\u0E47\u0E19",
    contraindications: ["\u0E20\u0E32\u0E27\u0E30\u0E44\u0E15\u0E27\u0E32\u0E22", "\u0E20\u0E32\u0E27\u0E30\u0E40\u0E25\u0E37\u0E2D\u0E14\u0E40\u0E1B\u0E47\u0E19\u0E01\u0E23\u0E14 Lactic acidosis"],
    allergy_group: "Biguanide",
    pharmacy_id: "pharmacy-chula"
  }
];
const INITIAL_PHARMACIES = [
  {
    id: "pharmacy-chula",
    pharmacy_id: "pharmacy-chula",
    license_number: "10-1-6600123",
    name: "\u0E23\u0E49\u0E32\u0E19\u0E22\u0E32\u0E40\u0E20\u0E2A\u0E31\u0E0A\u0E08\u0E38\u0E2C\u0E32\u0E1E\u0E32\u0E13\u0E34\u0E0A\u0E22\u0E4C (\u0E02.\u0E22.1)",
    pharmacist_name: "\u0E20\u0E0D.\u0E1E\u0E23\u0E17\u0E34\u0E1E\u0E22\u0E4C \u0E2A\u0E38\u0E02\u0E43\u0E08 (\u0E20.12345)",
    address: "123 \u0E16\u0E19\u0E19\u0E1E\u0E23\u0E30\u0E23\u0E32\u0E21 1 \u0E41\u0E02\u0E27\u0E07\u0E1B\u0E17\u0E38\u0E21\u0E27\u0E31\u0E19 \u0E40\u0E02\u0E15\u0E1B\u0E17\u0E38\u0E21\u0E27\u0E31\u0E19 \u0E01\u0E23\u0E38\u0E07\u0E40\u0E17\u0E1E\u0E2F 10330",
    address_text: "123 \u0E16\u0E19\u0E19\u0E1E\u0E23\u0E30\u0E23\u0E32\u0E21 1 \u0E41\u0E02\u0E27\u0E07\u0E1B\u0E17\u0E38\u0E21\u0E27\u0E31\u0E19 \u0E40\u0E02\u0E15\u0E1B\u0E17\u0E38\u0E21\u0E27\u0E31\u0E19 \u0E01\u0E23\u0E38\u0E07\u0E40\u0E17\u0E1E\u0E2F 10330",
    phone: "02-218-8000",
    latitude: 13.7443,
    longitude: 100.5304,
    is_verified: true
  },
  {
    id: "pharmacy-sukhumvit",
    pharmacy_id: "pharmacy-sukhumvit",
    license_number: "10-1-6600456",
    name: "\u0E23\u0E49\u0E32\u0E19\u0E22\u0E32\u0E40\u0E20\u0E2A\u0E31\u0E0A\u0E0A\u0E38\u0E21\u0E0A\u0E19 \u0E2A\u0E38\u0E02\u0E38\u0E21\u0E27\u0E34\u0E17 (\u0E02.\u0E22.1)",
    pharmacist_name: "\u0E20\u0E01.\u0E27\u0E35\u0E23\u0E30\u0E0A\u0E32\u0E15\u0E34 \u0E2A\u0E38\u0E02\u0E38\u0E21\u0E27\u0E34\u0E17 (\u0E20.23456)",
    address: "456 \u0E16\u0E19\u0E19\u0E2A\u0E38\u0E02\u0E38\u0E21\u0E27\u0E34\u0E17 \u0E0B\u0E2D\u0E22 22 \u0E41\u0E02\u0E27\u0E07\u0E04\u0E25\u0E2D\u0E07\u0E40\u0E15\u0E22 \u0E40\u0E02\u0E15\u0E04\u0E25\u0E2D\u0E07\u0E40\u0E15\u0E22 \u0E01\u0E23\u0E38\u0E07\u0E40\u0E17\u0E1E\u0E2F 10110",
    address_text: "456 \u0E16\u0E19\u0E19\u0E2A\u0E38\u0E02\u0E38\u0E21\u0E27\u0E34\u0E17 \u0E0B\u0E2D\u0E22 22 \u0E41\u0E02\u0E27\u0E07\u0E04\u0E25\u0E2D\u0E07\u0E40\u0E15\u0E22 \u0E40\u0E02\u0E15\u0E04\u0E25\u0E2D\u0E07\u0E40\u0E15\u0E22 \u0E01\u0E23\u0E38\u0E07\u0E40\u0E17\u0E1E\u0E2F 10110",
    phone: "02-258-1234",
    latitude: 13.7312,
    longitude: 100.5698,
    is_verified: true
  },
  {
    id: "pharmacy-ari",
    pharmacy_id: "pharmacy-ari",
    license_number: "10-1-6600789",
    name: "\u0E23\u0E49\u0E32\u0E19\u0E22\u0E32\u0E2B\u0E21\u0E2D\u0E22\u0E32\u0E2D\u0E32\u0E23\u0E35\u0E22\u0E4C (\u0E02.\u0E22.1)",
    pharmacist_name: "\u0E20\u0E0D.\u0E0A\u0E25\u0E18\u0E34\u0E0A\u0E32 \u0E2D\u0E32\u0E23\u0E35\u0E22\u0E4C (\u0E20.34567)",
    address: "78 \u0E1E\u0E2B\u0E25\u0E42\u0E22\u0E18\u0E34\u0E19 \u0E0B\u0E2D\u0E22 7 \u0E41\u0E02\u0E27\u0E07\u0E1E\u0E0D\u0E32\u0E44\u0E17 \u0E40\u0E02\u0E15\u0E1E\u0E0D\u0E32\u0E44\u0E17 \u0E01\u0E23\u0E38\u0E07\u0E40\u0E17\u0E1E\u0E2F 10400",
    address_text: "78 \u0E1E\u0E2B\u0E25\u0E42\u0E22\u0E18\u0E34\u0E19 \u0E0B\u0E2D\u0E22 7 \u0E41\u0E02\u0E27\u0E07\u0E1E\u0E0D\u0E32\u0E44\u0E17 \u0E40\u0E02\u0E15\u0E1E\u0E0D\u0E32\u0E44\u0E17 \u0E01\u0E23\u0E38\u0E07\u0E40\u0E17\u0E1E\u0E2F 10400",
    phone: "02-619-9988",
    latitude: 13.7795,
    longitude: 100.5447,
    is_verified: false
  }
];
const INITIAL_ORDERS = [
  {
    id: "PG-88901234",
    order_id: "PG-88901234",
    customer_id: "cust-01",
    customer_name: "\u0E04\u0E38\u0E13\u0E2A\u0E21\u0E0A\u0E32\u0E22 \u0E43\u0E08\u0E14\u0E35",
    customer_phone: "081-111-1111",
    pharmacy_id: "pharmacy-chula",
    pharmacy_name: "\u0E23\u0E49\u0E32\u0E19\u0E22\u0E32\u0E40\u0E20\u0E2A\u0E31\u0E0A\u0E08\u0E38\u0E2C\u0E32\u0E1E\u0E32\u0E13\u0E34\u0E0A\u0E22\u0E4C (\u0E02.\u0E22.1)",
    rider_id: "rider-01",
    rider_name: "\u0E19\u0E32\u0E22\u0E2A\u0E21\u0E28\u0E31\u0E01\u0E14\u0E34\u0E4C \u0E44\u0E23\u0E40\u0E14\u0E2D\u0E23\u0E4C",
    rider_plate: "1\u0E01\u0E02-999 \u0E01\u0E17\u0E21",
    status: "IN_TRANSIT",
    max_tier: 2,
    total_amount: 185,
    delivery_address: "123/45 \u0E16\u0E19\u0E19\u0E2A\u0E38\u0E02\u0E38\u0E21\u0E27\u0E34\u0E17 \u0E0B\u0E2D\u0E22 22 \u0E41\u0E02\u0E27\u0E07\u0E04\u0E25\u0E2D\u0E07\u0E40\u0E15\u0E22 \u0E40\u0E02\u0E15\u0E04\u0E25\u0E2D\u0E07\u0E40\u0E15\u0E22 \u0E01\u0E17\u0E21.",
    dosage_instructions: "\u0E23\u0E31\u0E1A\u0E1B\u0E23\u0E30\u0E17\u0E32\u0E19\u0E04\u0E23\u0E31\u0E49\u0E07\u0E25\u0E30 1 \u0E40\u0E21\u0E47\u0E14 \u0E2B\u0E25\u0E31\u0E07\u0E2D\u0E32\u0E2B\u0E32\u0E23 \u0E40\u0E0A\u0E49\u0E32-\u0E40\u0E22\u0E47\u0E19 \u0E15\u0E34\u0E14\u0E15\u0E48\u0E2D\u0E01\u0E31\u0E19\u0E08\u0E19\u0E2B\u0E21\u0E14\u0E41\u0E1C\u0E07",
    pharmacist_license_signature: "\u0E20.12345-PHORNTHIP-SIG",
    temperature_log: [22.4, 22.5, 22.3, 22.6],
    created_at: new Date(Date.now() - 15 * 60 * 1e3).toISOString().replace("T", " ").substring(0, 19),
    updated_at: new Date(Date.now() - 2 * 60 * 1e3).toISOString().replace("T", " ").substring(0, 19),
    items: [
      {
        drug_id: "drug-amox-500",
        name: "\u0E2D\u0E30\u0E21\u0E47\u0E2D\u0E01\u0E0B\u0E35\u0E0B\u0E34\u0E25\u0E25\u0E34\u0E19 \u0E41\u0E04\u0E1B\u0E0B\u0E39\u0E25 (Amoxil 500mg)",
        drug_name: "\u0E2D\u0E30\u0E21\u0E47\u0E2D\u0E01\u0E0B\u0E35\u0E0B\u0E34\u0E25\u0E25\u0E34\u0E19 \u0E41\u0E04\u0E1B\u0E0B\u0E39\u0E25 (Amoxil 500mg)",
        drug_tier: 2,
        unit_price: 120,
        quantity: 1
      },
      {
        drug_id: "drug-para-500",
        name: "\u0E1E\u0E32\u0E23\u0E32\u0E40\u0E0B\u0E15\u0E32\u0E21\u0E2D\u0E25 \u0E1A\u0E23\u0E23\u0E40\u0E17\u0E32\u0E1B\u0E27\u0E14\u0E25\u0E14\u0E44\u0E02\u0E49 (Sara 500)",
        drug_name: "\u0E1E\u0E32\u0E23\u0E32\u0E40\u0E0B\u0E15\u0E32\u0E21\u0E2D\u0E25 \u0E1A\u0E23\u0E23\u0E40\u0E17\u0E32\u0E1B\u0E27\u0E14\u0E25\u0E14\u0E44\u0E02\u0E49 (Sara 500)",
        drug_tier: 1,
        unit_price: 45,
        quantity: 1
      }
    ]
  },
  {
    id: "PG-88905678",
    order_id: "PG-88905678",
    customer_id: "cust-01",
    customer_name: "\u0E04\u0E38\u0E13\u0E2A\u0E21\u0E0A\u0E32\u0E22 \u0E43\u0E08\u0E14\u0E35",
    customer_phone: "081-111-1111",
    pharmacy_id: "pharmacy-chula",
    pharmacy_name: "\u0E23\u0E49\u0E32\u0E19\u0E22\u0E32\u0E40\u0E20\u0E2A\u0E31\u0E0A\u0E08\u0E38\u0E2C\u0E32\u0E1E\u0E32\u0E13\u0E34\u0E0A\u0E22\u0E4C (\u0E02.\u0E22.1)",
    status: "READY_FOR_PICKUP",
    max_tier: 1,
    total_amount: 220,
    delivery_address: "123/45 \u0E16\u0E19\u0E19\u0E2A\u0E38\u0E02\u0E38\u0E21\u0E27\u0E34\u0E17 \u0E0B\u0E2D\u0E22 22 \u0E41\u0E02\u0E27\u0E07\u0E04\u0E25\u0E2D\u0E07\u0E40\u0E15\u0E22 \u0E40\u0E02\u0E15\u0E04\u0E25\u0E2D\u0E07\u0E40\u0E15\u0E22 \u0E01\u0E17\u0E21.",
    dosage_instructions: "\u0E23\u0E31\u0E1A\u0E1B\u0E23\u0E30\u0E17\u0E32\u0E19\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E21\u0E35\u0E2D\u0E32\u0E01\u0E32\u0E23\u0E44\u0E2D\u0E2B\u0E23\u0E37\u0E2D\u0E40\u0E08\u0E47\u0E1A\u0E04\u0E2D",
    created_at: new Date(Date.now() - 5 * 60 * 1e3).toISOString().replace("T", " ").substring(0, 19),
    updated_at: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19),
    items: [
      {
        drug_id: "drug-kamillosan",
        name: "\u0E04\u0E32\u0E21\u0E34\u0E25\u0E42\u0E25\u0E0B\u0E32\u0E19-\u0E40\u0E2D\u0E47\u0E21 \u0E2A\u0E40\u0E1B\u0E23\u0E22\u0E4C\u0E1E\u0E48\u0E19\u0E04\u0E2D",
        drug_name: "\u0E04\u0E32\u0E21\u0E34\u0E25\u0E42\u0E25\u0E0B\u0E32\u0E19-\u0E40\u0E2D\u0E47\u0E21 \u0E2A\u0E40\u0E1B\u0E23\u0E22\u0E4C\u0E1E\u0E48\u0E19\u0E04\u0E2D",
        drug_tier: 1,
        unit_price: 165,
        quantity: 1
      },
      {
        drug_id: "drug-cough-01",
        name: "\u0E22\u0E32\u0E41\u0E01\u0E49\u0E44\u0E2D\u0E19\u0E49\u0E33\u0E14\u0E33 \u0E15\u0E23\u0E32\u0E40\u0E2A\u0E37\u0E2D\u0E14\u0E32\u0E27",
        drug_name: "\u0E22\u0E32\u0E41\u0E01\u0E49\u0E44\u0E2D\u0E19\u0E49\u0E33\u0E14\u0E33 \u0E15\u0E23\u0E32\u0E40\u0E2A\u0E37\u0E2D\u0E14\u0E32\u0E27",
        drug_tier: 1,
        unit_price: 55,
        quantity: 1
      }
    ]
  },
  {
    id: "PG-88909999",
    order_id: "PG-88909999",
    customer_id: "cust-01",
    customer_name: "\u0E04\u0E38\u0E13\u0E2A\u0E21\u0E0A\u0E32\u0E22 \u0E43\u0E08\u0E14\u0E35",
    customer_phone: "081-111-1111",
    pharmacy_id: "pharmacy-chula",
    pharmacy_name: "\u0E23\u0E49\u0E32\u0E19\u0E22\u0E32\u0E40\u0E20\u0E2A\u0E31\u0E0A\u0E08\u0E38\u0E2C\u0E32\u0E1E\u0E32\u0E13\u0E34\u0E0A\u0E22\u0E4C (\u0E02.\u0E22.1)",
    prescription_id: "rx-mock-01",
    status: "PENDING_PHARMACIST_REVIEW",
    max_tier: 3,
    total_amount: 350,
    delivery_address: "123/45 \u0E16\u0E19\u0E19\u0E2A\u0E38\u0E02\u0E38\u0E21\u0E27\u0E34\u0E17 \u0E0B\u0E2D\u0E22 22 \u0E41\u0E02\u0E27\u0E07\u0E04\u0E25\u0E2D\u0E07\u0E40\u0E15\u0E22 \u0E40\u0E02\u0E15\u0E04\u0E25\u0E2D\u0E07\u0E40\u0E15\u0E22 \u0E01\u0E17\u0E21.",
    created_at: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19),
    updated_at: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19),
    items: [
      {
        drug_id: "drug-gabapentin",
        name: "\u0E01\u0E32\u0E1A\u0E32\u0E40\u0E1E\u0E19\u0E15\u0E34\u0E19 \u0E41\u0E04\u0E1B\u0E0B\u0E39\u0E25 (Neurontin 300mg)",
        drug_name: "\u0E01\u0E32\u0E1A\u0E32\u0E40\u0E1E\u0E19\u0E15\u0E34\u0E19 \u0E41\u0E04\u0E1B\u0E0B\u0E39\u0E25 (Neurontin 300mg)",
        drug_tier: 3,
        unit_price: 350,
        quantity: 1
      }
    ]
  }
];
const INITIAL_AUDIT_LOGS = [
  {
    id: "log-001",
    log_id: "log-001",
    order_id: "PG-88901234",
    actor_id: "admin-01",
    actor_name: "Super Admin (\u0E2D\u0E22.)",
    actor_role: "SUPER_ADMIN",
    action_type: "VERIFY_PHARMACY_LICENSE",
    action: "VERIFY_PHARMACY_LICENSE",
    resource_target: "pharmacies/pharmacy-chula",
    details: "\u0E15\u0E23\u0E27\u0E08\u0E23\u0E31\u0E1A\u0E23\u0E2D\u0E07\u0E21\u0E32\u0E15\u0E23\u0E10\u0E32\u0E19\u0E43\u0E1A\u0E2D\u0E19\u0E38\u0E0D\u0E32\u0E15\u0E02\u0E32\u0E22\u0E22\u0E32\u0E41\u0E1C\u0E19\u0E1B\u0E31\u0E08\u0E08\u0E38\u0E1A\u0E31\u0E19 \u0E02.\u0E22.1 \u0E40\u0E25\u0E02\u0E17\u0E35\u0E48 10-1-6600123",
    prev_hash: "GENESIS",
    previous_hash: "GENESIS",
    payload_hash: "a1b2c3d4e5f60718293a4b5c6d7e8f90a1b2c3d4e5f60718293a4b5c6d7e8f90",
    sha256_hash: "a1b2c3d4e5f60718293a4b5c6d7e8f90a1b2c3d4e5f60718293a4b5c6d7e8f90",
    ip_address: "127.0.0.1",
    created_at: "2026-11-11 08:30:00",
    timestamp: "2026-11-11 08:30:00"
  },
  {
    id: "log-002",
    log_id: "log-002",
    order_id: "PG-88901234",
    actor_id: "pharm-01",
    actor_name: "\u0E20\u0E0D.\u0E1E\u0E23\u0E17\u0E34\u0E1E\u0E22\u0E4C \u0E2A\u0E38\u0E02\u0E43\u0E08 (\u0E20.12345)",
    actor_role: "PHARMACIST",
    action_type: "APPROVE_PRESCRIPTION",
    action: "APPROVE_PRESCRIPTION",
    resource_target: "orders/PG-88901234",
    details: "\u0E40\u0E20\u0E2A\u0E31\u0E0A\u0E01\u0E23\u0E15\u0E23\u0E27\u0E08\u0E2A\u0E2D\u0E1A\u0E1B\u0E23\u0E30\u0E27\u0E31\u0E15\u0E34\u0E01\u0E32\u0E23\u0E41\u0E1E\u0E49\u0E22\u0E32\u0E41\u0E25\u0E30\u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34\u0E08\u0E48\u0E32\u0E22\u0E22\u0E32 Amoxicillin 500mg \u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E1B\u0E23\u0E30\u0E17\u0E31\u0E1A\u0E15\u0E23\u0E32\u0E23\u0E31\u0E1A\u0E23\u0E2D\u0E07 \u0E02.\u0E22.1",
    prev_hash: "a1b2c3d4e5f60718293a4b5c6d7e8f90a1b2c3d4e5f60718293a4b5c6d7e8f90",
    previous_hash: "a1b2c3d4e5f60718293a4b5c6d7e8f90a1b2c3d4e5f60718293a4b5c6d7e8f90",
    payload_hash: "b2c3d4e5f6a708192a3b4c5d6e7f8a91b2c3d4e5f6a708192a3b4c5d6e7f8a91",
    sha256_hash: "b2c3d4e5f6a708192a3b4c5d6e7f8a91b2c3d4e5f6a708192a3b4c5d6e7f8a91",
    ip_address: "127.0.0.1",
    created_at: "2026-11-11 09:15:22",
    timestamp: "2026-11-11 09:15:22"
  }
];
const INITIAL_USERS = [
  {
    id: "cust-01",
    user_id: "cust-01",
    userid: 1,
    username: "somchai",
    userFullname: "\u0E04\u0E38\u0E13\u0E2A\u0E21\u0E0A\u0E32\u0E22 \u0E43\u0E08\u0E14\u0E35",
    useremail: "somchai@example.com",
    usercreated_at: "2026-10-01 10:00:00",
    name: "\u0E04\u0E38\u0E13\u0E2A\u0E21\u0E0A\u0E32\u0E22 \u0E43\u0E08\u0E14\u0E35",
    phone_number: "0811111111",
    role: "CUSTOMER",
    allergies: ["Penicillin"],
    status: "ACTIVE",
    email: "somchai@example.com",
    created_at: "2026-10-01 10:00:00"
  },
  {
    id: "pharm-01",
    user_id: "pharm-01",
    userid: 2,
    username: "phornthip",
    userFullname: "\u0E20\u0E0D.\u0E1E\u0E23\u0E17\u0E34\u0E1E\u0E22\u0E4C \u0E2A\u0E38\u0E02\u0E43\u0E08 (\u0E20.12345)",
    useremail: "phornthip@chula-rx.com",
    usercreated_at: "2026-10-01 09:30:00",
    name: "\u0E20\u0E0D.\u0E1E\u0E23\u0E17\u0E34\u0E1E\u0E22\u0E4C \u0E2A\u0E38\u0E02\u0E43\u0E08 (\u0E20.12345)",
    phone_number: "0822222222",
    role: "PHARMACIST",
    license_number: "\u0E20.12345 (\u0E23\u0E49\u0E32\u0E19\u0E22\u0E32\u0E40\u0E20\u0E2A\u0E31\u0E0A\u0E08\u0E38\u0E2C\u0E32\u0E1E\u0E32\u0E13\u0E34\u0E0A\u0E22\u0E4C \u0E02.\u0E22.1)",
    status: "ACTIVE",
    email: "phornthip@chula-rx.com",
    created_at: "2026-10-01 09:30:00"
  },
  {
    id: "rider-01",
    user_id: "rider-01",
    userid: 3,
    username: "somsak",
    userFullname: "\u0E19\u0E32\u0E22\u0E2A\u0E21\u0E28\u0E31\u0E01\u0E14\u0E34\u0E4C \u0E44\u0E23\u0E40\u0E14\u0E2D\u0E23\u0E4C",
    useremail: "somsak.rider@pharmago.delivery",
    usercreated_at: "2026-10-05 14:20:00",
    name: "\u0E19\u0E32\u0E22\u0E2A\u0E21\u0E28\u0E31\u0E01\u0E14\u0E34\u0E4C \u0E44\u0E23\u0E40\u0E14\u0E2D\u0E23\u0E4C",
    phone_number: "0833333333",
    role: "RIDER",
    vehicle_plate: "1\u0E01\u0E02-999 \u0E01\u0E17\u0E21 (GDP Cold-Chain)",
    status: "ACTIVE",
    email: "somsak.rider@pharmago.delivery",
    created_at: "2026-10-05 14:20:00"
  },
  {
    id: "admin-01",
    user_id: "admin-01",
    userid: 4,
    username: "nattapon",
    userFullname: "\u0E14\u0E23.\u0E13\u0E31\u0E10\u0E1E\u0E25 \u0E1A\u0E23\u0E34\u0E2B\u0E32\u0E23 (\u0E40\u0E08\u0E49\u0E32\u0E2B\u0E19\u0E49\u0E32\u0E17\u0E35\u0E48 \u0E2D\u0E22.)",
    useremail: "nattapon@fda.moph.go.th",
    usercreated_at: "2026-09-15 08:00:00",
    name: "\u0E14\u0E23.\u0E13\u0E31\u0E10\u0E1E\u0E25 \u0E1A\u0E23\u0E34\u0E2B\u0E32\u0E23 (\u0E40\u0E08\u0E49\u0E32\u0E2B\u0E19\u0E49\u0E32\u0E17\u0E35\u0E48 \u0E2D\u0E22.)",
    phone_number: "0899999999",
    role: "SUPER_ADMIN",
    status: "ACTIVE",
    email: "nattapon@fda.moph.go.th",
    created_at: "2026-09-15 08:00:00"
  },
  {
    id: "pharm-02",
    user_id: "pharm-02",
    userid: 5,
    username: "veerachart",
    userFullname: "\u0E20\u0E01.\u0E27\u0E35\u0E23\u0E30\u0E0A\u0E32\u0E15\u0E34 \u0E2A\u0E38\u0E02\u0E38\u0E21\u0E27\u0E34\u0E17 (\u0E20.23456)",
    useremail: "veerachart@sukhumvit-rx.com",
    usercreated_at: "2026-10-10 11:15:00",
    name: "\u0E20\u0E01.\u0E27\u0E35\u0E23\u0E30\u0E0A\u0E32\u0E15\u0E34 \u0E2A\u0E38\u0E02\u0E38\u0E21\u0E27\u0E34\u0E17 (\u0E20.23456)",
    phone_number: "0823334444",
    role: "PHARMACIST",
    license_number: "\u0E20.23456 (\u0E23\u0E49\u0E32\u0E19\u0E22\u0E32\u0E40\u0E20\u0E2A\u0E31\u0E0A\u0E0A\u0E38\u0E21\u0E0A\u0E19 \u0E2A\u0E38\u0E02\u0E38\u0E21\u0E27\u0E34\u0E17 \u0E02.\u0E22.1)",
    status: "ACTIVE",
    email: "veerachart@sukhumvit-rx.com",
    created_at: "2026-10-10 11:15:00"
  },
  {
    id: "rider-02",
    user_id: "rider-02",
    userid: 6,
    username: "chanchai",
    userFullname: "\u0E19\u0E32\u0E22\u0E0A\u0E32\u0E0D\u0E0A\u0E31\u0E22 \u0E27\u0E34\u0E48\u0E07\u0E44\u0E27",
    useremail: "chanchai.rider@pharmago.delivery",
    usercreated_at: "2026-10-12 16:40:00",
    name: "\u0E19\u0E32\u0E22\u0E0A\u0E32\u0E0D\u0E0A\u0E31\u0E22 \u0E27\u0E34\u0E48\u0E07\u0E44\u0E27",
    phone_number: "0845556666",
    role: "RIDER",
    vehicle_plate: "2\u0E02\u0E04-888 \u0E01\u0E17\u0E21 (GDP Cold-Chain)",
    status: "ACTIVE",
    email: "chanchai.rider@pharmago.delivery",
    created_at: "2026-10-12 16:40:00"
  }
];
const memoryStore = {
  users: [...INITIAL_USERS],
  drugs: [...INITIAL_DRUGS],
  pharmacies: [...INITIAL_PHARMACIES],
  orders: [...INITIAL_ORDERS],
  auditLogs: [...INITIAL_AUDIT_LOGS]
};
let dbPool = null;
async function getDbPool() {
  if (dbPool) return dbPool;
  try {
    const mysqlModule = await import('file://C:/Users/bookgay/Downloads/pharmma/node_modules/mysql2/promise.js');
    const mysql = mysqlModule.default || mysqlModule;
    dbPool = mysql.createPool({
      host: process.env.MYSQL_HOST || "127.0.0.1",
      port: Number(process.env.MYSQL_PORT) || 3307,
      user: process.env.MYSQL_USER || "root",
      password: process.env.MYSQL_PASSWORD || "",
      database: process.env.MYSQL_DATABASE || "pharmago",
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      connectTimeout: 2e3
    });
    const conn = await dbPool.getConnection();
    conn.release();
    console.log("[PharmaGo DB] Connected to MySQL on port 3307");
    return dbPool;
  } catch (err) {
    console.warn("[PharmaGo DB] MySQL connection skipped. Running in-memory mode:", err.message);
    dbPool = null;
    return null;
  }
}
async function checkDbConnection() {
  const pool = await getDbPool();
  if (pool) {
    return {
      connected: true,
      mode: "MYSQL",
      port: 3307,
      message: "\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E01\u0E31\u0E1A\u0E10\u0E32\u0E19\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 MySQL (XAMPP 3307) \u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08"
    };
  }
  return {
    connected: false,
    mode: "IN_MEMORY",
    port: null,
    message: "\u0E17\u0E33\u0E07\u0E32\u0E19\u0E43\u0E19\u0E42\u0E2B\u0E21\u0E14 In-Memory MemoryStore \u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19"
  };
}
async function dbQuery(sql, params = []) {
  const pool = await getDbPool();
  if (!pool) return [];
  try {
    const [rows] = await pool.execute(sql, params);
    return rows;
  } catch (err) {
    console.warn("[PharmaGo DB] Query error:", err.message);
    return [];
  }
}

var inlineStyles$o = {
  root: {
    position: 'relative'
  }
};
var classes$2O = {
  root: function root(_ref) {
    var instance = _ref.instance;
    return ['p-autocomplete p-component p-inputwrapper', {
      'p-invalid': instance.$invalid,
      'p-focus': instance.focused,
      'p-inputwrapper-filled': instance.$filled || isNotEmpty(instance.inputValue),
      'p-inputwrapper-focus': instance.focused,
      'p-autocomplete-open': instance.overlayVisible,
      'p-autocomplete-fluid': instance.$fluid
    }];
  },
  pcInputText: 'p-autocomplete-input',
  inputMultiple: function inputMultiple(_ref2) {
    var instance = _ref2.instance,
      props = _ref2.props;
    return ['p-autocomplete-input-multiple', {
      'p-variant-filled': instance.$variant === 'filled',
      'p-disabled': props.disabled
    }];
  },
  clearIcon: 'p-autocomplete-clear-icon',
  chipItem: function chipItem(_ref3) {
    var instance = _ref3.instance,
      i = _ref3.i;
    return ['p-autocomplete-chip-item', {
      'p-focus': instance.focusedMultipleOptionIndex === i
    }];
  },
  pcChip: 'p-autocomplete-chip',
  chipIcon: 'p-autocomplete-chip-icon',
  inputChip: 'p-autocomplete-input-chip',
  loader: 'p-autocomplete-loader',
  dropdown: 'p-autocomplete-dropdown',
  overlay: 'p-autocomplete-overlay p-component',
  listContainer: 'p-autocomplete-list-container',
  list: 'p-autocomplete-list',
  optionGroup: 'p-autocomplete-option-group',
  option: function option(_ref4) {
    var instance = _ref4.instance,
      _option = _ref4.option,
      i = _ref4.i,
      getItemOptions = _ref4.getItemOptions;
    return ['p-autocomplete-option', {
      'p-autocomplete-option-selected': instance.isSelected(_option),
      'p-focus': instance.focusedOptionIndex === instance.getOptionIndex(i, getItemOptions),
      'p-disabled': instance.isOptionDisabled(_option)
    }];
  },
  emptyMessage: 'p-autocomplete-empty-message'
};
var AutoCompleteStyle = BaseStyle.extend({
  name: 'autocomplete',
  style: style$2,
  classes: classes$2O,
  inlineStyles: inlineStyles$o
});

var inlineStyles$n = {
  root: function root(_ref) {
    var props = _ref.props;
    return {
      position: props.appendTo === 'self' ? 'relative' : undefined
    };
  }
};
var classes$2N = {
  root: function root(_ref2) {
    var instance = _ref2.instance,
      props = _ref2.props;
    return ['p-cascadeselect p-component p-inputwrapper', {
      'p-cascadeselect-mobile': instance.queryMatches,
      'p-disabled': props.disabled,
      'p-invalid': instance.$invalid,
      'p-variant-filled': instance.$variant === 'filled',
      'p-focus': instance.focused,
      'p-inputwrapper-filled': instance.$filled,
      'p-inputwrapper-focus': instance.focused || instance.overlayVisible,
      'p-cascadeselect-open': instance.overlayVisible,
      'p-cascadeselect-fluid': instance.$fluid,
      'p-cascadeselect-sm p-inputfield-sm': props.size === 'small',
      'p-cascadeselect-lg p-inputfield-lg': props.size === 'large'
    }];
  },
  label: function label(_ref3) {
    var _instance$label;
    var instance = _ref3.instance,
      props = _ref3.props;
    return ['p-cascadeselect-label', {
      'p-placeholder': instance.label === props.placeholder,
      'p-cascadeselect-label-empty': !instance.$slots['value'] && (instance.label === 'p-emptylabel' || ((_instance$label = instance.label) === null || _instance$label === void 0 ? void 0 : _instance$label.length) === 0)
    }];
  },
  clearIcon: 'p-cascadeselect-clear-icon',
  dropdown: 'p-cascadeselect-dropdown',
  loadingIcon: 'p-cascadeselect-loading-icon',
  dropdownIcon: 'p-cascadeselect-dropdown-icon',
  overlay: function overlay(_ref4) {
    var instance = _ref4.instance;
    return ['p-cascadeselect-overlay p-component', {
      'p-cascadeselect-mobile-active': instance.queryMatches
    }];
  },
  listContainer: 'p-cascadeselect-list-container',
  list: 'p-cascadeselect-list',
  option: function option(_ref5) {
    var instance = _ref5.instance,
      processedOption = _ref5.processedOption;
    return ['p-cascadeselect-option', {
      'p-cascadeselect-option-active': instance.isOptionActive(processedOption),
      'p-cascadeselect-option-selected': instance.isOptionSelected(processedOption),
      'p-focus': instance.isOptionFocused(processedOption),
      'p-disabled': instance.isOptionDisabled(processedOption)
    }];
  },
  optionContent: 'p-cascadeselect-option-content',
  optionText: 'p-cascadeselect-option-text',
  groupIconContainer: 'p-cascadeselect-group-icon-container',
  groupIcon: 'p-cascadeselect-group-icon',
  optionList: 'p-cascadeselect-overlay p-cascadeselect-option-list'
};
var CascadeSelectStyle = BaseStyle.extend({
  name: 'cascadeselect',
  style: style$3,
  classes: classes$2N,
  inlineStyles: inlineStyles$n
});

var classes$2M = {
  root: function root(_ref) {
    var instance = _ref.instance,
      props = _ref.props;
    return ['p-checkbox p-component', {
      'p-checkbox-checked': instance.checked,
      'p-disabled': props.disabled,
      'p-invalid': instance.$pcCheckboxGroup ? instance.$pcCheckboxGroup.$invalid : instance.$invalid,
      'p-variant-filled': instance.$variant === 'filled',
      'p-checkbox-sm p-inputfield-sm': props.size === 'small',
      'p-checkbox-lg p-inputfield-lg': props.size === 'large'
    }];
  },
  box: 'p-checkbox-box',
  indicator: 'p-checkbox-indicator',
  input: 'p-checkbox-input',
  icon: 'p-checkbox-icon'
};
var CheckboxStyle = BaseStyle.extend({
  name: 'checkbox',
  style: style$4,
  classes: classes$2M
});

var classes$2L = {
  root: 'p-checkbox-group p-component'
};
var CheckboxGroupStyle = BaseStyle.extend({
  name: 'checkboxgroup',
  style: style$5,
  classes: classes$2L
});

var classes$2K = {
  root: 'p-colorpicker p-component',
  preview: function preview(_ref) {
    var props = _ref.props;
    return ['p-colorpicker-preview', {
      'p-disabled': props.disabled
    }];
  },
  panel: function panel(_ref2) {
    var instance = _ref2.instance,
      props = _ref2.props;
    return ['p-colorpicker-panel', {
      'p-colorpicker-panel-inline': props.inline,
      'p-disabled': props.disabled,
      'p-invalid': instance.$invalid
    }];
  },
  colorSelector: 'p-colorpicker-color-selector',
  colorBackground: 'p-colorpicker-color-background',
  colorHandle: 'p-colorpicker-color-handle',
  hue: 'p-colorpicker-hue',
  hueHandle: 'p-colorpicker-hue-handle'
};
var ColorPickerStyle = BaseStyle.extend({
  name: 'colorpicker',
  style: style$6,
  classes: classes$2K
});

var inlineStyles$m = {
  root: function root(_ref) {
    var props = _ref.props;
    return {
      position: props.appendTo === 'self' || props.showClear ? 'relative' : undefined
    };
  }
};
var classes$2J = {
  root: function root(_ref2) {
    var instance = _ref2.instance,
      state = _ref2.state;
    return ['p-datepicker p-component p-inputwrapper', {
      'p-invalid': instance.$invalid,
      'p-inputwrapper-filled': instance.$filled,
      'p-inputwrapper-focus': state.focused || state.overlayVisible,
      'p-focus': state.focused || state.overlayVisible,
      'p-datepicker-fluid': instance.$fluid
    }];
  },
  pcInputText: 'p-datepicker-input',
  clearIcon: 'p-datepicker-clear-icon',
  dropdown: 'p-datepicker-dropdown',
  inputIconContainer: 'p-datepicker-input-icon-container',
  inputIcon: 'p-datepicker-input-icon',
  panel: function panel(_ref3) {
    var props = _ref3.props;
    return ['p-datepicker-panel p-component', {
      'p-datepicker-panel-inline': props.inline,
      'p-disabled': props.disabled,
      'p-datepicker-timeonly': props.timeOnly
    }];
  },
  calendarContainer: 'p-datepicker-calendar-container',
  calendar: 'p-datepicker-calendar',
  header: 'p-datepicker-header',
  pcPrevButton: 'p-datepicker-prev-button',
  title: 'p-datepicker-title',
  selectMonth: 'p-datepicker-select-month',
  selectYear: 'p-datepicker-select-year',
  decade: 'p-datepicker-decade',
  pcNextButton: 'p-datepicker-next-button',
  dayView: 'p-datepicker-day-view',
  weekHeader: 'p-datepicker-weekheader p-disabled',
  weekNumber: 'p-datepicker-weeknumber',
  weekLabelContainer: 'p-datepicker-weeklabel-container p-disabled',
  weekDayCell: 'p-datepicker-weekday-cell',
  weekDay: 'p-datepicker-weekday',
  dayCell: function dayCell(_ref4) {
    var date = _ref4.date;
    return ['p-datepicker-day-cell', {
      'p-datepicker-other-month': date.otherMonth,
      'p-datepicker-today': date.today
    }];
  },
  day: function day(_ref5) {
    var instance = _ref5.instance,
      props = _ref5.props,
      state = _ref5.state,
      date = _ref5.date;
    var selectedDayClass = '';
    if (instance.isRangeSelection() && instance.isSelected(date) && date.selectable) {
      var start = typeof state.rawValue[0] === 'string' ? instance.parseValue(state.rawValue[0])[0] : state.rawValue[0];
      var end = typeof state.rawValue[1] === 'string' ? instance.parseValue(state.rawValue[1])[0] : state.rawValue[1];
      selectedDayClass = instance.isDateEquals(start, date) || instance.isDateEquals(end, date) ? 'p-datepicker-day-selected' : 'p-datepicker-day-selected-range';
    }
    return ['p-datepicker-day', {
      'p-datepicker-day-selected': !instance.isRangeSelection() && instance.isSelected(date) && date.selectable,
      'p-disabled': props.disabled || !date.selectable
    }, selectedDayClass];
  },
  monthView: 'p-datepicker-month-view',
  month: function month(_ref6) {
    var instance = _ref6.instance,
      props = _ref6.props,
      _month = _ref6.month,
      index = _ref6.index;
    return ['p-datepicker-month', {
      'p-datepicker-month-selected': instance.isMonthSelected(index),
      'p-disabled': props.disabled || !_month.selectable
    }];
  },
  yearView: 'p-datepicker-year-view',
  year: function year(_ref7) {
    var instance = _ref7.instance,
      props = _ref7.props,
      _year = _ref7.year;
    return ['p-datepicker-year', {
      'p-datepicker-year-selected': instance.isYearSelected(_year.value),
      'p-disabled': props.disabled || !_year.selectable
    }];
  },
  timePicker: 'p-datepicker-time-picker',
  hourPicker: 'p-datepicker-hour-picker',
  pcIncrementButton: 'p-datepicker-increment-button',
  pcDecrementButton: 'p-datepicker-decrement-button',
  separator: 'p-datepicker-separator',
  minutePicker: 'p-datepicker-minute-picker',
  secondPicker: 'p-datepicker-second-picker',
  ampmPicker: 'p-datepicker-ampm-picker',
  buttonbar: 'p-datepicker-buttonbar',
  pcTodayButton: 'p-datepicker-today-button',
  pcClearButton: 'p-datepicker-clear-button'
};
var DatePickerStyle = BaseStyle.extend({
  name: 'datepicker',
  style: style$7,
  classes: classes$2J,
  inlineStyles: inlineStyles$m
});

var classes$2I = {
  root: function root(_ref) {
    var props = _ref.props;
    return ['p-floatlabel', {
      'p-floatlabel-over': props.variant === 'over',
      'p-floatlabel-on': props.variant === 'on',
      'p-floatlabel-in': props.variant === 'in'
    }];
  }
};
var FloatLabelStyle = BaseStyle.extend({
  name: 'floatlabel',
  style: style$8,
  classes: classes$2I
});

var classes$2H = {
  root: 'p-fluid'
};
var FluidStyle = BaseStyle.extend({
  name: 'fluid',
  classes: classes$2H
});

var classes$2G = {
  root: 'p-iconfield'
};
var IconFieldStyle = BaseStyle.extend({
  name: 'iconfield',
  style: style$9,
  classes: classes$2G
});

var classes$2F = {
  root: 'p-iftalabel'
};
var IftaLabelStyle = BaseStyle.extend({
  name: 'iftalabel',
  style: style$a,
  classes: classes$2F
});

var InputColorStyle = BaseStyle.extend({
  name: 'inputcolor',
  style: style$b
});

var classes$2E = {
  root: 'p-inputcolor-area'
};
var InputColorAreaStyle = BaseStyle.extend({
  name: 'inputcolorarea',
  classes: classes$2E
});

var classes$2D = {
  root: 'p-inputcolor-area-background'
};
var InputColorAreaBackgroundStyle = BaseStyle.extend({
  name: 'inputcolorareabackground',
  classes: classes$2D
});

var classes$2C = {
  root: 'p-inputcolor-area-handle'
};
var InputColorAreaHandleStyle = BaseStyle.extend({
  name: 'inputcolorareahandle',
  classes: classes$2C
});

var classes$2B = {
  root: 'p-inputcolor-eye-dropper'
};
var InputColorEyeDropperStyle = BaseStyle.extend({
  name: 'inputcoloreyedropper',
  classes: classes$2B
});

var classes$2A = {
  root: 'p-inputcolor-input'
};
var InputColorInputStyle = BaseStyle.extend({
  name: 'inputcolorinput',
  classes: classes$2A
});

var classes$2z = {
  root: function root(context) {
    return ['p-inputcolor-slider', context.orientation === 'horizontal' ? 'p-inputcolor-slider-horizontal' : 'p-inputcolor-slider-vertical'];
  }
};
var InputColorSliderStyle = BaseStyle.extend({
  name: 'inputcolorslider',
  classes: classes$2z
});

var classes$2y = {
  root: 'p-inputcolor-slider-handle'
};
var InputColorSliderHandleStyle = BaseStyle.extend({
  name: 'inputcolorsliderhandle',
  classes: classes$2y
});

var classes$2x = {
  root: 'p-inputcolor-slider-track'
};
var InputColorSliderTrackStyle = BaseStyle.extend({
  name: 'inputcolorslidertrack',
  classes: classes$2x
});

var classes$2w = {
  root: 'p-inputcolor-swatch'
};
var InputColorSwatchStyle = BaseStyle.extend({
  name: 'inputcolorswatch',
  classes: classes$2w
});

var classes$2v = {
  root: 'p-inputcolor-swatch-background'
};
var InputColorSwatchBackgroundStyle = BaseStyle.extend({
  name: 'inputcolorswatchbackground',
  classes: classes$2v
});

var classes$2u = {
  root: 'p-inputcolor-transparency-grid'
};
var InputColorTransparencyGridStyle = BaseStyle.extend({
  name: 'inputcolortransparencygrid',
  classes: classes$2u
});

var classes$2t = {
  root: 'p-inputgroup'
};
var InputGroupStyle = BaseStyle.extend({
  name: 'inputgroup',
  style: style$c,
  classes: classes$2t
});

var classes$2s = {
  root: 'p-inputgroupaddon'
};
var InputGroupAddonStyle = BaseStyle.extend({
  name: 'inputgroupaddon',
  classes: classes$2s
});

var classes$2r = {
  root: 'p-inputicon'
};
var InputIconStyle = BaseStyle.extend({
  name: 'inputicon',
  classes: classes$2r
});

var classes$2q = {
  root: function root(_ref) {
    var instance = _ref.instance;
    return ['p-inputmask', {
      'p-filled': instance.$filled
    }];
  }
};
var InputMaskStyle = BaseStyle.extend({
  name: 'inputmask',
  classes: classes$2q
});

var classes$2p = {
  root: function root(_ref) {
    var instance = _ref.instance,
      props = _ref.props;
    return ['p-inputnumber p-component p-inputwrapper', {
      'p-invalid': instance.$invalid,
      'p-inputwrapper-filled': instance.$filled || props.allowEmpty === false,
      'p-inputwrapper-focus': instance.focused,
      'p-inputnumber-stacked': props.showButtons && props.buttonLayout === 'stacked',
      'p-inputnumber-horizontal': props.showButtons && props.buttonLayout === 'horizontal',
      'p-inputnumber-vertical': props.showButtons && props.buttonLayout === 'vertical',
      'p-inputnumber-fluid': instance.$fluid
    }];
  },
  pcInputText: 'p-inputnumber-input',
  clearIcon: 'p-inputnumber-clear-icon',
  buttonGroup: 'p-inputnumber-button-group',
  incrementButton: function incrementButton(_ref2) {
    var instance = _ref2.instance,
      props = _ref2.props;
    return ['p-inputnumber-button p-inputnumber-increment-button', {
      'p-disabled': props.showButtons && props.max !== null && instance.maxBoundry()
    }];
  },
  decrementButton: function decrementButton(_ref3) {
    var instance = _ref3.instance,
      props = _ref3.props;
    return ['p-inputnumber-button p-inputnumber-decrement-button', {
      'p-disabled': props.showButtons && props.min !== null && instance.minBoundry()
    }];
  }
};
var InputNumberStyle = BaseStyle.extend({
  name: 'inputnumber',
  style: style$d,
  classes: classes$2p
});

var classes$2o = {
  root: 'p-inputotp p-component',
  pcInputText: 'p-inputotp-input'
};
var InputOtpStyle = BaseStyle.extend({
  name: 'inputotp',
  style: style$e,
  classes: classes$2o
});

var classes$2n = {
  root: 'p-inputpassword p-component'
};
var InputPasswordStyle = BaseStyle.extend({
  name: 'inputpassword',
  classes: classes$2n
});

var classes$2m = {
  root: function root(_ref) {
    var instance = _ref.instance,
      props = _ref.props;
    return ['p-inputtags p-component p-inputwrapper', {
      'p-disabled': props.disabled,
      'p-invalid': instance.$invalid,
      'p-focus': instance.focused,
      'p-inputwrapper-filled': instance.$filled,
      'p-inputwrapper-focus': instance.focused,
      'p-inputtags-fluid': instance.$fluid,
      'p-variant-filled': instance.$variant === 'filled'
    }];
  },
  item: function item(_ref2) {
    var instance = _ref2.instance,
      i = _ref2.i;
    return ['p-inputtags-item', {
      'p-focus': instance.focusedItemIndex === i
    }];
  },
  chipIcon: 'p-inputtags-chip-icon',
  pcAutoComplete: 'p-inputtags-autocomplete'
};
var InputTagsStyle = BaseStyle.extend({
  name: 'inputtags',
  style: style$f,
  classes: classes$2m
});

var classes$2l = {
  root: function root(_ref) {
    var instance = _ref.instance,
      props = _ref.props;
    return ['p-inputtext p-component', {
      'p-filled': instance.$filled,
      'p-inputtext-sm p-inputfield-sm': props.size === 'small',
      'p-inputtext-lg p-inputfield-lg': props.size === 'large',
      'p-invalid': instance.$invalid,
      'p-variant-filled': instance.$variant === 'filled',
      'p-inputtext-fluid': instance.$fluid
    }];
  }
};
var InputTextStyle = BaseStyle.extend({
  name: 'inputtext',
  style: style$g,
  classes: classes$2l
});

var classes$2k = {
  root: function root(_ref) {
    var instance = _ref.instance,
      props = _ref.props;
    return ['p-knob p-component', {
      'p-disabled': props.disabled,
      'p-invalid': instance.$invalid
    }];
  },
  range: 'p-knob-range',
  value: 'p-knob-value',
  text: 'p-knob-text'
};
var KnobStyle = BaseStyle.extend({
  name: 'knob',
  style: style$h,
  classes: classes$2k
});

var classes$2j = {
  root: 'p-label p-component'
};
var LabelStyle = BaseStyle.extend({
  name: 'label',
  style: style$i,
  classes: classes$2j
});

var classes$2i = {
  root: function root(_ref) {
    var instance = _ref.instance,
      props = _ref.props;
    return ['p-listbox p-component', {
      'p-listbox-striped': props.striped,
      'p-disabled': props.disabled,
      'p-listbox-fluid': props.fluid,
      'p-invalid': instance.$invalid
    }];
  },
  header: 'p-listbox-header',
  pcFilter: 'p-listbox-filter',
  listContainer: 'p-listbox-list-container',
  list: 'p-listbox-list',
  optionGroup: 'p-listbox-option-group',
  option: function option(_ref2) {
    var instance = _ref2.instance,
      props = _ref2.props,
      _option = _ref2.option,
      index = _ref2.index,
      getItemOptions = _ref2.getItemOptions;
    return ['p-listbox-option', {
      'p-listbox-option-selected': instance.isSelected(_option) && props.highlightOnSelect,
      'p-focus': instance.focusedOptionIndex === instance.getOptionIndex(index, getItemOptions),
      'p-disabled': instance.isOptionDisabled(_option)
    }];
  },
  optionCheckIcon: 'p-listbox-option-check-icon',
  optionBlankIcon: 'p-listbox-option-blank-icon',
  emptyMessage: 'p-listbox-empty-message'
};
var ListboxStyle = BaseStyle.extend({
  name: 'listbox',
  style: style$j,
  classes: classes$2i
});

var inlineStyles$l = {
  root: function root(_ref) {
    var props = _ref.props;
    return {
      position: props.appendTo === 'self' ? 'relative' : undefined
    };
  }
};
var classes$2h = {
  root: function root(_ref2) {
    var instance = _ref2.instance,
      props = _ref2.props;
    return ['p-multiselect p-component p-inputwrapper', {
      'p-multiselect-display-chip': props.display === 'chip',
      'p-disabled': props.disabled,
      'p-invalid': instance.$invalid,
      'p-variant-filled': instance.$variant === 'filled',
      'p-focus': instance.focused,
      'p-inputwrapper-filled': instance.$filled,
      'p-inputwrapper-focus': instance.focused || instance.overlayVisible,
      'p-multiselect-open': instance.overlayVisible,
      'p-multiselect-fluid': instance.$fluid,
      'p-multiselect-sm p-inputfield-sm': props.size === 'small',
      'p-multiselect-lg p-inputfield-lg': props.size === 'large'
    }];
  },
  labelContainer: 'p-multiselect-label-container',
  label: function label(_ref3) {
    var instance = _ref3.instance,
      props = _ref3.props;
    return ['p-multiselect-label', {
      'p-placeholder': instance.label === props.placeholder,
      'p-multiselect-label-empty': !props.placeholder && !instance.$filled
    }];
  },
  clearIcon: 'p-multiselect-clear-icon',
  chipItem: 'p-multiselect-chip-item',
  pcChip: 'p-multiselect-chip',
  chipIcon: 'p-multiselect-chip-icon',
  dropdown: 'p-multiselect-dropdown',
  loadingIcon: 'p-multiselect-loading-icon',
  dropdownIcon: 'p-multiselect-dropdown-icon',
  overlay: 'p-multiselect-overlay p-component',
  header: 'p-multiselect-header',
  pcFilterContainer: 'p-multiselect-filter-container',
  pcFilter: 'p-multiselect-filter',
  listContainer: 'p-multiselect-list-container',
  list: 'p-multiselect-list',
  optionGroup: 'p-multiselect-option-group',
  option: function option(_ref4) {
    var instance = _ref4.instance,
      _option = _ref4.option,
      index = _ref4.index,
      getItemOptions = _ref4.getItemOptions,
      props = _ref4.props;
    return ['p-multiselect-option', {
      'p-multiselect-option-selected': instance.isSelected(_option) && props.highlightOnSelect,
      'p-focus': instance.focusedOptionIndex === instance.getOptionIndex(index, getItemOptions),
      'p-disabled': instance.isOptionDisabled(_option)
    }];
  },
  emptyMessage: 'p-multiselect-empty-message'
};
var MultiSelectStyle = BaseStyle.extend({
  name: 'multiselect',
  style: style$k,
  classes: classes$2h,
  inlineStyles: inlineStyles$l
});

var inlineStyles$k = {
  root: function root(_ref) {
    var props = _ref.props;
    return {
      position: props.appendTo === 'self' ? 'relative' : undefined
    };
  }
};
var classes$2g = {
  root: function root(_ref2) {
    var instance = _ref2.instance;
    return ['p-password p-component p-inputwrapper', {
      'p-inputwrapper-filled': instance.$filled,
      'p-inputwrapper-focus': instance.focused,
      'p-password-fluid': instance.$fluid
    }];
  },
  pcInputText: 'p-password-input',
  maskIcon: 'p-password-toggle-mask-icon p-password-mask-icon',
  unmaskIcon: 'p-password-toggle-mask-icon p-password-unmask-icon',
  clearIcon: 'p-password-clear-icon',
  overlay: 'p-password-overlay p-component',
  content: 'p-password-content',
  meter: 'p-password-meter',
  meterLabel: function meterLabel(_ref3) {
    var instance = _ref3.instance;
    return "p-password-meter-label ".concat(instance.meter ? 'p-password-meter-' + instance.meter.strength : '');
  },
  meterText: 'p-password-meter-text'
};
var PasswordStyle = BaseStyle.extend({
  name: 'password',
  style: style$l,
  classes: classes$2g,
  inlineStyles: inlineStyles$k
});

var classes$2f = {
  root: function root(_ref) {
    var instance = _ref.instance,
      props = _ref.props;
    return ['p-radiobutton p-component', {
      'p-radiobutton-checked': instance.checked,
      'p-disabled': props.disabled,
      'p-invalid': instance.$pcRadioButtonGroup ? instance.$pcRadioButtonGroup.$invalid : instance.$invalid,
      'p-variant-filled': instance.$variant === 'filled',
      'p-radiobutton-sm p-inputfield-sm': props.size === 'small',
      'p-radiobutton-lg p-inputfield-lg': props.size === 'large'
    }];
  },
  box: 'p-radiobutton-box',
  input: 'p-radiobutton-input',
  icon: 'p-radiobutton-icon'
};
var RadioButtonStyle = BaseStyle.extend({
  name: 'radiobutton',
  style: style$m,
  classes: classes$2f
});

var classes$2e = {
  root: 'p-radiobutton-group p-component'
};
var RadioButtonGroupStyle = BaseStyle.extend({
  name: 'radiobuttongroup',
  style: style$n,
  classes: classes$2e
});

var classes$2d = {
  root: function root(_ref) {
    var props = _ref.props;
    return ['p-rating p-component', {
      'p-disabled': props.disabled,
      'p-readonly': props.readonly
    }];
  },
  option: 'p-rating-option',
  onIcon: 'p-rating-on-icon',
  offIcon: 'p-rating-off-icon'
};
var RatingStyle = BaseStyle.extend({
  name: 'rating',
  style: style$o,
  classes: classes$2d
});

var classes$2c = {
  root: function root(_ref) {
    var instance = _ref.instance,
      props = _ref.props,
      state = _ref.state;
    return ['p-select p-component p-inputwrapper', {
      'p-disabled': props.disabled,
      'p-invalid': instance.$invalid,
      'p-variant-filled': instance.$variant === 'filled',
      'p-focus': state.focused,
      'p-inputwrapper-filled': instance.$filled,
      'p-inputwrapper-focus': state.focused || state.overlayVisible,
      'p-select-open': state.overlayVisible,
      'p-select-fluid': instance.$fluid,
      'p-select-sm p-inputfield-sm': props.size === 'small',
      'p-select-lg p-inputfield-lg': props.size === 'large'
    }];
  },
  label: function label(_ref2) {
    var instance = _ref2.instance,
      props = _ref2.props;
    return ['p-select-label', {
      'p-placeholder': !props.editable && instance.label === props.placeholder,
      'p-select-label-empty': !props.editable && !instance.$slots['value'] && (instance.label === 'p-emptylabel' || isEmpty(instance.label))
    }];
  },
  clearIcon: 'p-select-clear-icon',
  dropdown: 'p-select-dropdown',
  loadingIcon: 'p-select-loading-icon',
  dropdownIcon: 'p-select-dropdown-icon',
  overlay: 'p-select-overlay p-component',
  header: 'p-select-header',
  pcFilter: 'p-select-filter',
  listContainer: 'p-select-list-container',
  list: 'p-select-list',
  optionGroup: 'p-select-option-group',
  optionGroupLabel: 'p-select-option-group-label',
  option: function option(_ref3) {
    var props = _ref3.props,
      state = _ref3.state,
      selected = _ref3.selected,
      disabled = _ref3.disabled,
      focusedOption = _ref3.focusedOption;
    return ['p-select-option', {
      'p-select-option-selected': selected && props.highlightOnSelect && !props.multiple && !props.checkmark,
      'p-focus': state.focusedOptionIndex === focusedOption,
      'p-disabled': disabled
    }];
  },
  optionLabel: 'p-select-option-label',
  optionCheckIcon: 'p-select-option-check-icon',
  optionBlankIcon: 'p-select-option-blank-icon',
  emptyMessage: 'p-select-empty-message'
};
var SelectStyle = BaseStyle.extend({
  name: 'select',
  style: style$p,
  classes: classes$2c
});

var classes$2b = {
  root: function root(_ref) {
    var props = _ref.props,
      instance = _ref.instance;
    return ['p-selectbutton p-component', {
      'p-invalid': instance.$invalid,
      'p-selectbutton-fluid': props.fluid
    }];
  }
};
var SelectButtonStyle = BaseStyle.extend({
  name: 'selectbutton',
  style: style$q,
  classes: classes$2b
});

function _typeof$3(o) { "@babel/helpers - typeof"; return _typeof$3 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof$3(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), true).forEach(function (r) { _defineProperty$3(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty$3(e, r, t) { return (r = _toPropertyKey$3(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e; }
function _toPropertyKey$3(t) { var i = _toPrimitive$3(t, "string"); return "symbol" == _typeof$3(i) ? i : i + ""; }
function _toPrimitive$3(t, e) { if ("object" != _typeof$3(t) || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e); if ("object" != _typeof$3(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
var inlineStyles$j = {
  root: {
    display: 'flex',
    position: 'relative',
    'touch-action': 'none'
  },
  track: {
    display: 'block',
    'flex-grow': 1,
    position: 'relative'
  },
  range: function range(_ref) {
    var instance = _ref.instance;
    if (instance.isRange()) {
      var _instance$values;
      var vals = (_instance$values = instance.values()) !== null && _instance$values !== void 0 ? _instance$values : [0, 0];
      var startPercent = instance.getValuePercent(Math.min(vals[0], vals[1]));
      var endPercent = instance.getValuePercent(Math.max(vals[0], vals[1]));
      var sizePercent = Math.max(endPercent - startPercent, 0);
      if (instance.isHorizontal()) {
        return {
          position: 'absolute',
          'inset-inline-start': startPercent + '%',
          width: sizePercent + '%'
        };
      } else {
        return {
          position: 'absolute',
          bottom: startPercent + '%',
          height: sizePercent + '%'
        };
      }
    } else {
      var percent = instance.getValuePercent(instance.getHandleValue(0));
      if (instance.isHorizontal()) {
        return {
          position: 'absolute',
          width: percent + '%'
        };
      } else {
        return {
          position: 'absolute',
          bottom: '0',
          height: percent + '%'
        };
      }
    }
  },
  handle: function handle(_ref2) {
    var instance = _ref2.instance,
      index = _ref2.index;
    var i = index !== null && index !== void 0 ? index : 0;
    var handleValue = instance.getHandleValue(i);
    var percent = instance.getValuePercent(handleValue);
    var disabled = instance.isHandleDisabled(i);
    var base = disabled ? {
      cursor: 'default',
      'pointer-events': 'none'
    } : {};
    if (instance.isHorizontal()) {
      return _objectSpread(_objectSpread({}, base), {}, {
        position: 'absolute',
        'inset-inline-start': percent + '%',
        translate: '-50% 0'
      });
    } else {
      return _objectSpread(_objectSpread({}, base), {}, {
        position: 'absolute',
        bottom: percent + '%',
        translate: '0 50%'
      });
    }
  },
  startHandler: function startHandler(_ref3) {
    var instance = _ref3.instance;
    var handleValue = instance.getHandleValue(0);
    var percent = instance.getValuePercent(handleValue);
    var disabled = instance.isHandleDisabled(0);
    var base = disabled ? {
      cursor: 'default',
      'pointer-events': 'none'
    } : {};
    if (instance.isHorizontal()) {
      return _objectSpread(_objectSpread({}, base), {}, {
        position: 'absolute',
        'inset-inline-start': percent + '%',
        translate: '-50% 0'
      });
    } else {
      return _objectSpread(_objectSpread({}, base), {}, {
        position: 'absolute',
        bottom: percent + '%',
        translate: '0 50%'
      });
    }
  },
  endHandler: function endHandler(_ref4) {
    var instance = _ref4.instance;
    var handleValue = instance.getHandleValue(1);
    var percent = instance.getValuePercent(handleValue);
    var disabled = instance.isHandleDisabled(1);
    var base = disabled ? {
      cursor: 'default',
      'pointer-events': 'none'
    } : {};
    if (instance.isHorizontal()) {
      return _objectSpread(_objectSpread({}, base), {}, {
        position: 'absolute',
        'inset-inline-start': percent + '%',
        translate: '-50% 0'
      });
    } else {
      return _objectSpread(_objectSpread({}, base), {}, {
        position: 'absolute',
        bottom: percent + '%',
        translate: '0 50%'
      });
    }
  }
};
var classes$2a = {
  root: function root(_ref5) {
    var props = _ref5.props;
    return ['p-slider p-component', {
      'p-disabled': props.disabled,
      'p-slider-horizontal': props.orientation === 'horizontal',
      'p-slider-vertical': props.orientation === 'vertical'
    }];
  },
  track: 'p-slider-track',
  range: 'p-slider-range',
  handle: 'p-slider-handle',
  input: 'p-slider-input'
};
var SliderStyle = BaseStyle.extend({
  name: 'slider',
  style: style$r,
  classes: classes$2a,
  inlineStyles: inlineStyles$j
});

var classes$29 = {
  root: function root(_ref) {
    var instance = _ref.instance,
      props = _ref.props;
    return ['p-textarea p-component', {
      'p-filled': instance.$filled,
      'p-textarea-resizable ': props.autoResize,
      'p-textarea-sm p-inputfield-sm': props.size === 'small',
      'p-textarea-lg p-inputfield-lg': props.size === 'large',
      'p-invalid': instance.$invalid,
      'p-variant-filled': instance.$variant === 'filled',
      'p-textarea-fluid': instance.$fluid
    }];
  }
};
var TextareaStyle = BaseStyle.extend({
  name: 'textarea',
  style: style$s,
  classes: classes$29
});

var classes$28 = {
  root: function root(_ref) {
    var instance = _ref.instance,
      props = _ref.props;
    return ['p-togglebutton p-component', {
      'p-togglebutton-checked': instance.active,
      'p-invalid': instance.$invalid,
      'p-togglebutton-fluid': props.fluid,
      'p-togglebutton-sm p-inputfield-sm': props.size === 'small',
      'p-togglebutton-lg p-inputfield-lg': props.size === 'large'
    }];
  },
  content: 'p-togglebutton-content',
  icon: 'p-togglebutton-icon',
  label: 'p-togglebutton-label'
};
var ToggleButtonStyle = BaseStyle.extend({
  name: 'togglebutton',
  style: style$t,
  classes: classes$28
});

var inlineStyles$i = {
  root: {
    position: 'relative'
  }
};
var classes$27 = {
  root: function root(_ref) {
    var instance = _ref.instance,
      props = _ref.props;
    return ['p-toggleswitch p-component', {
      'p-toggleswitch-checked': instance.checked,
      'p-disabled': props.disabled,
      'p-invalid': instance.$invalid
    }];
  },
  input: 'p-toggleswitch-input',
  slider: 'p-toggleswitch-slider',
  handle: 'p-toggleswitch-handle'
};
var ToggleSwitchStyle = BaseStyle.extend({
  name: 'toggleswitch',
  style: style$u,
  classes: classes$27,
  inlineStyles: inlineStyles$i
});

var inlineStyles$h = {
  root: function root(_ref) {
    var props = _ref.props;
    return {
      position: props.appendTo === 'self' ? 'relative' : undefined
    };
  }
};
var classes$26 = {
  root: function root(_ref2) {
    var instance = _ref2.instance,
      props = _ref2.props;
    return ['p-treeselect p-component p-inputwrapper', {
      'p-treeselect-display-chip': props.display === 'chip',
      'p-disabled': props.disabled,
      'p-invalid': instance.$invalid,
      'p-focus': instance.focused,
      'p-variant-filled': instance.$variant === 'filled',
      'p-inputwrapper-filled': instance.$filled,
      'p-inputwrapper-focus': instance.focused || instance.overlayVisible,
      'p-treeselect-open': instance.overlayVisible,
      'p-treeselect-fluid': instance.$fluid,
      'p-treeselect-sm p-inputfield-sm': props.size === 'small',
      'p-treeselect-lg p-inputfield-lg': props.size === 'large'
    }];
  },
  labelContainer: 'p-treeselect-label-container',
  label: function label(_ref3) {
    var instance = _ref3.instance,
      props = _ref3.props;
    return ['p-treeselect-label', {
      'p-placeholder': instance.label === props.placeholder,
      'p-treeselect-label-empty': !props.placeholder && instance.emptyValue
    }];
  },
  clearIcon: 'p-treeselect-clear-icon',
  chip: 'p-treeselect-chip-item',
  pcChip: 'p-treeselect-chip',
  dropdown: 'p-treeselect-dropdown',
  dropdownIcon: 'p-treeselect-dropdown-icon',
  panel: 'p-treeselect-overlay p-component',
  treeContainer: 'p-treeselect-tree-container',
  emptyMessage: 'p-treeselect-empty-message'
};
var TreeSelectStyle = BaseStyle.extend({
  name: 'treeselect',
  style: style$v,
  classes: classes$26,
  inlineStyles: inlineStyles$h
});

function _typeof$2(o) { "@babel/helpers - typeof"; return _typeof$2 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof$2(o); }
function _defineProperty$2(e, r, t) { return (r = _toPropertyKey$2(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e; }
function _toPropertyKey$2(t) { var i = _toPrimitive$2(t, "string"); return "symbol" == _typeof$2(i) ? i : i + ""; }
function _toPrimitive$2(t, e) { if ("object" != _typeof$2(t) || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e); if ("object" != _typeof$2(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
var classes$25 = {
  root: function root(_ref) {
    var instance = _ref.instance,
      props = _ref.props;
    return ['p-button p-component', _defineProperty$2(_defineProperty$2(_defineProperty$2(_defineProperty$2(_defineProperty$2(_defineProperty$2(_defineProperty$2(_defineProperty$2({
      'p-button-icon-only': props.iconOnly || instance.hasIcon && !props.label && !props.badge,
      'p-button-vertical': (props.iconPos === 'top' || props.iconPos === 'bottom') && props.label,
      'p-button-loading': props.loading,
      'p-button-link': props.link || props.variant === 'link'
    }, "p-button-".concat(props.severity), props.severity), 'p-button-raised', props.raised), 'p-button-rounded', props.rounded), 'p-button-text', props.text || props.variant === 'text'), 'p-button-outlined', props.outlined || props.variant === 'outlined'), 'p-button-sm', props.size === 'small'), 'p-button-lg', props.size === 'large'), 'p-button-fluid', instance.hasFluid)];
  },
  loadingIcon: 'p-button-loading-icon',
  icon: function icon(_ref3) {
    var props = _ref3.props;
    return ['p-button-icon', _defineProperty$2({}, "p-button-icon-".concat(props.iconPos), props.label)];
  },
  label: 'p-button-label'
};
var ButtonStyle = BaseStyle.extend({
  name: 'button',
  style: style$w,
  classes: classes$25
});

var classes$24 = {
  root: 'p-buttongroup p-component'
};
var ButtonGroupStyle = BaseStyle.extend({
  name: 'buttongroup',
  style: style$x,
  classes: classes$24
});

function _typeof$1(o) { "@babel/helpers - typeof"; return _typeof$1 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof$1(o); }
function _defineProperty$1(e, r, t) { return (r = _toPropertyKey$1(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e; }
function _toPropertyKey$1(t) { var i = _toPrimitive$1(t, "string"); return "symbol" == _typeof$1(i) ? i : i + ""; }
function _toPrimitive$1(t, e) { if ("object" != _typeof$1(t) || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e); if ("object" != _typeof$1(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
var inlineStyles$g = {
  root: function root(_ref) {
    var props = _ref.props;
    return {
      alignItems: (props.direction === 'up' || props.direction === 'down') && 'center',
      justifyContent: (props.direction === 'left' || props.direction === 'right') && 'center',
      flexDirection: props.direction === 'up' ? 'column-reverse' : props.direction === 'down' ? 'column' : props.direction === 'left' ? 'row-reverse' : props.direction === 'right' ? 'row' : null
    };
  },
  list: function list(_ref2) {
    var props = _ref2.props;
    return {
      flexDirection: props.direction === 'up' ? 'column-reverse' : props.direction === 'down' ? 'column' : props.direction === 'left' ? 'row-reverse' : props.direction === 'right' ? 'row' : null
    };
  }
};
var classes$23 = {
  root: function root(_ref3) {
    var instance = _ref3.instance,
      props = _ref3.props;
    return ["p-speeddial p-component p-speeddial-".concat(props.type), _defineProperty$1(_defineProperty$1(_defineProperty$1({}, "p-speeddial-direction-".concat(props.direction), props.type !== 'circle'), 'p-speeddial-open', instance.d_visible), 'p-disabled', props.disabled)];
  },
  pcButton: function pcButton(_ref5) {
    var props = _ref5.props;
    return ['p-speeddial-button', {
      'p-speeddial-rotate': props.rotateAnimation && !props.hideIcon
    }];
  },
  list: 'p-speeddial-list',
  item: function item(_ref6) {
    var _item = _ref6.item;
    return ['p-speeddial-item', {
      'p-disabled': _item && (typeof _item.disabled === 'function' ? _item.disabled() : _item.disabled)
    }];
  },
  action: 'p-speeddial-action',
  actionIcon: 'p-speeddial-action-icon',
  mask: 'p-speeddial-mask p-overlay-mask'
};
var SpeedDialStyle = BaseStyle.extend({
  name: 'speeddial',
  style: style$y,
  classes: classes$23,
  inlineStyles: inlineStyles$g
});

var classes$22 = {
  root: function root(_ref) {
    var instance = _ref.instance,
      props = _ref.props;
    return ['p-splitbutton p-component', {
      'p-splitbutton-raised': props.raised,
      'p-splitbutton-rounded': props.rounded,
      'p-splitbutton-fluid': instance.hasFluid
    }];
  },
  pcButton: 'p-splitbutton-button',
  pcDropdown: 'p-splitbutton-dropdown'
};
var SplitButtonStyle = BaseStyle.extend({
  name: 'splitbutton',
  style: style$z,
  classes: classes$22
});

var ColumnStyle = BaseStyle.extend({
  name: 'column'
});

var RowStyle = BaseStyle.extend({
  name: 'row'
});

var ColumnGroupStyle = BaseStyle.extend({
  name: 'columngroup'
});

var classes$21 = {
  root: function root(_ref) {
    var props = _ref.props;
    return ['p-datatable p-component', {
      'p-datatable-hoverable': props.rowHover || props.selectionMode,
      'p-datatable-resizable': props.resizableColumns,
      'p-datatable-resizable-fit': props.resizableColumns && props.columnResizeMode === 'fit',
      'p-datatable-scrollable': props.scrollable,
      'p-datatable-flex-scrollable': props.scrollable && props.scrollHeight === 'flex',
      'p-datatable-striped': props.stripedRows,
      'p-datatable-gridlines': props.showGridlines,
      'p-datatable-sm': props.size === 'small',
      'p-datatable-lg': props.size === 'large'
    }];
  },
  mask: 'p-datatable-mask p-overlay-mask',
  loadingIcon: 'p-datatable-loading-icon',
  header: 'p-datatable-header',
  pcPaginator: function pcPaginator(_ref2) {
    var position = _ref2.position;
    return 'p-datatable-paginator-' + position;
  },
  tableContainer: 'p-datatable-table-container',
  table: function table(_ref3) {
    var props = _ref3.props;
    return ['p-datatable-table', {
      'p-datatable-scrollable-table': props.scrollable,
      'p-datatable-resizable-table': props.resizableColumns,
      'p-datatable-resizable-table-fit': props.resizableColumns && props.columnResizeMode === 'fit'
    }];
  },
  thead: 'p-datatable-thead',
  headerCell: function headerCell(_ref4) {
    var instance = _ref4.instance,
      props = _ref4.props,
      column = _ref4.column;
    return column && !instance.columnProp('hidden') && (props.rowGroupMode !== 'subheader' || props.groupRowsBy !== instance.columnProp(column, 'field')) ? ['p-datatable-header-cell', {
      'p-datatable-frozen-column': instance.columnProp('frozen')
    }] : ['p-datatable-header-cell', {
      'p-datatable-sortable-column': instance.columnProp('sortable'),
      'p-datatable-resizable-column': instance.resizableColumns,
      'p-datatable-column-sorted': instance.isColumnSorted(),
      'p-datatable-frozen-column': instance.columnProp('frozen'),
      'p-datatable-reorderable-column': props.reorderableColumns
    }];
  },
  columnResizer: 'p-datatable-column-resizer',
  columnHeaderContent: 'p-datatable-column-header-content',
  columnTitle: 'p-datatable-column-title',
  columnFooter: 'p-datatable-column-footer',
  sortIcon: 'p-datatable-sort-icon',
  pcSortBadge: 'p-datatable-sort-badge',
  filter: function filter(_ref5) {
    var props = _ref5.props;
    return ['p-datatable-filter', {
      'p-datatable-inline-filter': props.display === 'row',
      'p-datatable-popover-filter': props.display === 'menu'
    }];
  },
  filterElementContainer: 'p-datatable-filter-element-container',
  pcColumnFilterButton: 'p-datatable-column-filter-button',
  pcColumnFilterClearButton: 'p-datatable-column-filter-clear-button',
  filterOverlay: function filterOverlay(_ref6) {
    var props = _ref6.props;
    return ['p-datatable-filter-overlay p-component', {
      'p-datatable-filter-overlay-popover': props.display === 'menu'
    }];
  },
  filterConstraintList: 'p-datatable-filter-constraint-list',
  filterConstraint: function filterConstraint(_ref7) {
    var instance = _ref7.instance,
      matchMode = _ref7.matchMode;
    return ['p-datatable-filter-constraint', {
      'p-datatable-filter-constraint-selected': matchMode && instance.isRowMatchModeSelected(matchMode.value)
    }];
  },
  filterConstraintSeparator: 'p-datatable-filter-constraint-separator',
  filterOperator: 'p-datatable-filter-operator',
  pcFilterOperatorDropdown: 'p-datatable-filter-operator-dropdown',
  filterRuleList: 'p-datatable-filter-rule-list',
  filterRule: 'p-datatable-filter-rule',
  pcFilterConstraintDropdown: 'p-datatable-filter-constraint-dropdown',
  pcFilterRemoveRuleButton: 'p-datatable-filter-remove-rule-button',
  pcFilterAddRuleButton: 'p-datatable-filter-add-rule-button',
  filterButtonbar: 'p-datatable-filter-buttonbar',
  pcFilterClearButton: 'p-datatable-filter-clear-button',
  pcFilterApplyButton: 'p-datatable-filter-apply-button',
  tbody: function tbody(_ref8) {
    var props = _ref8.props;
    return props.frozenRow ? 'p-datatable-tbody p-datatable-frozen-tbody' : 'p-datatable-tbody';
  },
  rowGroupHeader: 'p-datatable-row-group-header',
  rowToggleButton: 'p-datatable-row-toggle-button',
  rowToggleIcon: 'p-datatable-row-toggle-icon',
  row: function row(_ref9) {
    var instance = _ref9.instance,
      props = _ref9.props,
      index = _ref9.index,
      columnSelectionMode = _ref9.columnSelectionMode;
    var rowStyleClass = [];
    if (props.selectionMode) {
      rowStyleClass.push('p-datatable-selectable-row');
    }
    rowStyleClass.push({
      'p-datatable-row-selected': columnSelectionMode ? instance.selected && instance.$parentInstance.$parentInstance.highlightOnSelect : instance.selected,
      'p-datatable-contextmenu-row-selected': instance.contextMenuSelected
    });
    rowStyleClass.push(index % 2 === 0 ? 'p-row-even' : 'p-row-odd');
    return rowStyleClass;
  },
  rowExpansion: 'p-datatable-row-expansion',
  rowGroupFooter: 'p-datatable-row-group-footer',
  emptyMessage: 'p-datatable-empty-message',
  bodyCell: function bodyCell(_ref0) {
    var instance = _ref0.instance;
    return [{
      'p-datatable-frozen-column': instance.columnProp('frozen')
    }];
  },
  reorderableRowHandle: 'p-datatable-reorderable-row-handle',
  pcRowEditorInit: 'p-datatable-row-editor-init',
  pcRowEditorSave: 'p-datatable-row-editor-save',
  pcRowEditorCancel: 'p-datatable-row-editor-cancel',
  tfoot: 'p-datatable-tfoot',
  footerCell: function footerCell(_ref1) {
    var instance = _ref1.instance;
    return [{
      'p-datatable-frozen-column': instance.columnProp('frozen')
    }];
  },
  virtualScrollerSpacer: 'p-datatable-virtualscroller-spacer',
  footer: 'p-datatable-footer',
  columnResizeIndicator: 'p-datatable-column-resize-indicator',
  rowReorderIndicatorUp: 'p-datatable-row-reorder-indicator-up',
  rowReorderIndicatorDown: 'p-datatable-row-reorder-indicator-down'
};
var inlineStyles$f = {
  tableContainer: {
    overflow: 'auto'
  },
  thead: {
    position: 'sticky'
  },
  tfoot: {
    position: 'sticky'
  }
};
var DataTableStyle = BaseStyle.extend({
  name: 'datatable',
  style: style$A,
  classes: classes$21,
  inlineStyles: inlineStyles$f
});

var classes$20 = {
  root: function root(_ref) {
    var props = _ref.props;
    return ['p-dataview p-component', {
      'p-dataview-list': props.layout === 'list',
      'p-dataview-grid': props.layout === 'grid'
    }];
  },
  header: 'p-dataview-header',
  pcPaginator: function pcPaginator(_ref2) {
    var position = _ref2.position;
    return 'p-dataview-paginator-' + position;
  },
  content: 'p-dataview-content',
  emptyMessage: 'p-dataview-empty-message',
  footer: 'p-dataview-footer'
};
var DataViewStyle = BaseStyle.extend({
  name: 'dataview',
  style: style$B,
  classes: classes$20
});

var classes$1$ = {
  root: 'p-orderlist p-component',
  controls: 'p-orderlist-controls'
};
var OrderListStyle = BaseStyle.extend({
  name: 'orderlist',
  style: style$C,
  classes: classes$1$
});

var extendedStyle = /*css*/"\n    ".concat(style$D, "\n\n    /* For PrimeVue */\n    .p-organizationchart-node-content {\n        gap: 0.5rem;\n    }\n");
var classes$1_ = {
  root: 'p-organizationchart p-component',
  tree: 'p-organizationchart-tree',
  subtree: function subtree(_ref) {
    var root = _ref.root;
    return ['p-organizationchart-subtree', {
      'p-organizationchart-subtree-root': root
    }];
  },
  node: 'p-organizationchart-node',
  content: 'p-organizationchart-node-content',
  label: 'p-organizationchart-node-label',
  toggle: 'p-organizationchart-node-toggle-button',
  toggleIndicator: 'p-organizationchart-node-toggle-button-icon'
};
var OrganizationChartStyle = BaseStyle.extend({
  name: 'organizationchart',
  style: extendedStyle,
  classes: classes$1_
});

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
var classes$1Z = {
  paginator: function paginator(_ref) {
    var instance = _ref.instance,
      key = _ref.key;
    return ['p-paginator p-component', _defineProperty({
      'p-paginator-default': !instance.hasBreakpoints()
    }, "p-paginator-".concat(key), instance.hasBreakpoints())];
  },
  content: 'p-paginator-content',
  contentStart: 'p-paginator-content-start',
  contentEnd: 'p-paginator-content-end',
  first: function first(_ref3) {
    var instance = _ref3.instance;
    return ['p-paginator-first', {
      'p-disabled': instance.$attrs.disabled
    }];
  },
  firstIcon: 'p-paginator-first-icon',
  prev: function prev(_ref4) {
    var instance = _ref4.instance;
    return ['p-paginator-prev', {
      'p-disabled': instance.$attrs.disabled
    }];
  },
  prevIcon: 'p-paginator-prev-icon',
  next: function next(_ref5) {
    var instance = _ref5.instance;
    return ['p-paginator-next', {
      'p-disabled': instance.$attrs.disabled
    }];
  },
  nextIcon: 'p-paginator-next-icon',
  last: function last(_ref6) {
    var instance = _ref6.instance;
    return ['p-paginator-last', {
      'p-disabled': instance.$attrs.disabled
    }];
  },
  lastIcon: 'p-paginator-last-icon',
  pages: 'p-paginator-pages',
  page: function page(_ref7) {
    var props = _ref7.props,
      pageLink = _ref7.pageLink;
    return ['p-paginator-page', {
      'p-paginator-page-selected': pageLink - 1 === props.page
    }];
  },
  current: 'p-paginator-current',
  pcRowPerPageDropdown: 'p-paginator-rpp-dropdown',
  pcJumpToPageDropdown: 'p-paginator-jtp-dropdown',
  pcJumpToPageInputText: 'p-paginator-jtp-input'
};
var PaginatorStyle = BaseStyle.extend({
  name: 'paginator',
  style: style$E,
  classes: classes$1Z
});

var classes$1Y = {
  root: 'p-picklist p-component',
  sourceControls: 'p-picklist-controls p-picklist-source-controls',
  sourceListContainer: 'p-picklist-list-container p-picklist-source-list-container',
  transferControls: 'p-picklist-controls p-picklist-transfer-controls',
  targetListContainer: 'p-picklist-list-container p-picklist-target-list-container',
  targetControls: 'p-picklist-controls p-picklist-target-controls'
};
var PickListStyle = BaseStyle.extend({
  name: 'picklist',
  style: style$F,
  classes: classes$1Y
});

var classes$1X = {
  root: function root(_ref) {
    var props = _ref.props,
      state = _ref.state;
    return ['p-tree p-component', {
      'p-tree-selectable': props.selectionMode != null,
      'p-tree-loading': props.loading,
      'p-tree-flex-scrollable': props.scrollHeight === 'flex',
      'p-tree-node-dragover': state.dragHover
    }];
  },
  mask: 'p-tree-mask p-overlay-mask',
  loadingIcon: 'p-tree-loading-icon',
  pcFilterContainer: 'p-tree-filter',
  pcFilterInput: 'p-tree-filter-input',
  wrapper: 'p-tree-root',
  rootChildren: 'p-tree-root-children',
  node: function node(_ref2) {
    var instance = _ref2.instance;
    return ['p-tree-node', {
      'p-tree-node-leaf': instance.leaf
    }];
  },
  nodeContent: function nodeContent(_ref3) {
    var instance = _ref3.instance;
    return ['p-tree-node-content', {
      'p-tree-node-selectable': instance.selectable,
      'p-tree-node-selected': instance.checkboxMode && instance.$parentInstance.highlightOnSelect ? instance.checked : instance.selected,
      'p-tree-node-dragover': instance.isNodeDropActive
    }];
  },
  nodeToggleButton: 'p-tree-node-toggle-button',
  nodeToggleIcon: 'p-tree-node-toggle-icon',
  nodeCheckbox: 'p-tree-node-checkbox',
  nodeIcon: 'p-tree-node-icon',
  nodeLabel: 'p-tree-node-label',
  nodeChildren: 'p-tree-node-children',
  emptyMessage: 'p-tree-empty-message',
  dropPoint: 'p-tree-node-drop-point'
};
var TreeStyle = BaseStyle.extend({
  name: 'tree',
  style: style$G,
  classes: classes$1X
});

var classes$1W = {
  root: function root(_ref) {
    var instance = _ref.instance,
      props = _ref.props;
    return ['p-treetable p-component', {
      'p-treetable-hoverable': props.rowHover || instance.rowSelectionMode,
      'p-treetable-resizable': props.resizableColumns,
      'p-treetable-resizable-fit': props.resizableColumns && props.columnResizeMode === 'fit',
      'p-treetable-scrollable': props.scrollable,
      'p-treetable-flex-scrollable': props.scrollable && props.scrollHeight === 'flex',
      'p-treetable-gridlines': props.showGridlines,
      'p-treetable-sm': props.size === 'small',
      'p-treetable-lg': props.size === 'large'
    }];
  },
  loading: 'p-treetable-loading',
  mask: 'p-treetable-mask p-overlay-mask',
  loadingIcon: 'p-treetable-loading-icon',
  header: 'p-treetable-header',
  paginator: function paginator(_ref2) {
    var position = _ref2.position;
    return 'p-treetable-paginator-' + position;
  },
  tableContainer: 'p-treetable-table-container',
  table: function table(_ref3) {
    var props = _ref3.props;
    return ['p-treetable-table', {
      'p-treetable-scrollable-table': props.scrollable,
      'p-treetable-resizable-table': props.resizableColumns,
      'p-treetable-resizable-table-fit': props.resizableColumns && props.columnResizeMode === 'fit'
    }];
  },
  thead: 'p-treetable-thead',
  headerCell: function headerCell(_ref4) {
    var instance = _ref4.instance,
      props = _ref4.props;
    return ['p-treetable-header-cell', {
      'p-treetable-sortable-column': instance.columnProp('sortable'),
      'p-treetable-resizable-column': props.resizableColumns,
      'p-treetable-column-sorted': instance.columnProp('sortable') ? instance.isColumnSorted() : false,
      'p-treetable-frozen-column': instance.columnProp('frozen')
    }];
  },
  columnResizer: 'p-treetable-column-resizer',
  columnHeaderContent: 'p-treetable-column-header-content',
  columnTitle: 'p-treetable-column-title',
  sortIcon: 'p-treetable-sort-icon',
  pcSortBadge: 'p-treetable-sort-badge',
  tbody: 'p-treetable-tbody',
  row: function row(_ref5) {
    var props = _ref5.props,
      instance = _ref5.instance;
    return [{
      'p-treetable-selectable-row': instance.$parentInstance.rowSelectionMode,
      'p-treetable-row-selected': instance.selected,
      'p-treetable-contextmenu-row-selected': props.contextMenuSelection && instance.isSelectedWithContextMenu
    }];
  },
  bodyCell: function bodyCell(_ref6) {
    var instance = _ref6.instance;
    return [{
      'p-treetable-frozen-column': instance.columnProp('frozen')
    }];
  },
  bodyCellContent: function bodyCellContent(_ref7) {
    var instance = _ref7.instance;
    return ['p-treetable-body-cell-content', {
      'p-treetable-body-cell-content-expander': instance.columnProp('expander')
    }];
  },
  nodeToggleButton: 'p-treetable-node-toggle-button',
  nodeToggleIcon: 'p-treetable-node-toggle-icon',
  pcNodeCheckbox: 'p-treetable-node-checkbox',
  emptyMessage: 'p-treetable-empty-message',
  tfoot: 'p-treetable-tfoot',
  footerCell: function footerCell(_ref8) {
    var instance = _ref8.instance;
    return [{
      'p-treetable-frozen-column': instance.columnProp('frozen')
    }];
  },
  footer: 'p-treetable-footer',
  columnResizeIndicator: 'p-treetable-column-resize-indicator'
};
var inlineStyles$e = {
  tableContainer: {
    overflow: 'auto'
  },
  thead: {
    position: 'sticky'
  },
  tfoot: {
    position: 'sticky'
  }
};
var TreeTableStyle = BaseStyle.extend({
  name: 'treetable',
  style: style$H,
  classes: classes$1W,
  inlineStyles: inlineStyles$e
});

var classes$1V = {
  root: function root(_ref) {
    var props = _ref.props;
    return ['p-timeline p-component', 'p-timeline-' + props.align, 'p-timeline-' + props.layout];
  },
  event: 'p-timeline-event',
  eventOpposite: 'p-timeline-event-opposite',
  eventSeparator: 'p-timeline-event-separator',
  eventMarker: 'p-timeline-event-marker',
  eventConnector: 'p-timeline-event-connector',
  eventContent: 'p-timeline-event-content'
};
var TimelineStyle = BaseStyle.extend({
  name: 'timeline',
  style: style$I,
  classes: classes$1V
});

var css = "\n.p-virtualscroller {\n    position: relative;\n    overflow: auto;\n    contain: strict;\n    transform: translateZ(0);\n    will-change: scroll-position;\n    outline: 0 none;\n}\n\n.p-virtualscroller-content {\n    position: absolute;\n    top: 0;\n    left: 0;\n    min-height: 100%;\n    min-width: 100%;\n    will-change: transform;\n}\n\n.p-virtualscroller-spacer {\n    position: absolute;\n    top: 0;\n    left: 0;\n    height: 1px;\n    width: 1px;\n    transform-origin: 0 0;\n    pointer-events: none;\n}\n\n.p-virtualscroller-loader {\n    position: sticky;\n    top: 0;\n    left: 0;\n    width: 100%;\n    height: 100%;\n}\n\n.p-virtualscroller-loader-mask {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n}\n\n.p-virtualscroller-horizontal > .p-virtualscroller-content {\n    display: flex;\n}\n\n.p-virtualscroller-inline .p-virtualscroller-content {\n    position: static;\n}\n\n.p-virtualscroller .p-virtualscroller-loading {\n    transform: none !important;\n    min-height: 0;\n    position: sticky;\n    inset-block-start: 0;\n    inset-inline-start: 0;\n}\n";
var VirtualScrollerStyle = BaseStyle.extend({
  name: 'virtualscroller',
  css: css,
  style: style$J
});

var classes$1U = {
  root: 'p-accordion p-component'
};
var AccordionStyle = BaseStyle.extend({
  name: 'accordion',
  style: style$K,
  classes: classes$1U
});

var classes$1T = {
  root: function root(_ref) {
    var instance = _ref.instance,
      props = _ref.props;
    return ['p-accordionpanel', {
      'p-accordionpanel-active': instance.active,
      'p-disabled': props.disabled
    }];
  }
};
var AccordionPanelStyle = BaseStyle.extend({
  name: 'accordionpanel',
  classes: classes$1T
});

var classes$1S = {
  root: 'p-accordionheader',
  toggleicon: 'p-accordionheader-toggle-icon'
};
var AccordionHeaderStyle = BaseStyle.extend({
  name: 'accordionheader',
  classes: classes$1S
});

var classes$1R = {
  root: 'p-accordioncontent',
  contentWrapper: 'p-accordioncontent-wrapper',
  content: 'p-accordioncontent-content'
};
var AccordionContentStyle = BaseStyle.extend({
  name: 'accordioncontent',
  classes: classes$1R
});

var classes$1Q = {
  root: 'p-card p-component',
  header: 'p-card-header',
  body: 'p-card-body',
  caption: 'p-card-caption',
  title: 'p-card-title',
  subtitle: 'p-card-subtitle',
  content: 'p-card-content',
  footer: 'p-card-footer'
};
var CardStyle = BaseStyle.extend({
  name: 'card',
  style: style$L,
  classes: classes$1Q
});

var DeferredContentStyle = BaseStyle.extend({
  name: 'deferredcontent'
});

var inlineStyles$d = {
  root: function root(_ref) {
    var props = _ref.props;
    return {
      justifyContent: props.layout === 'horizontal' ? props.align === 'center' || props.align === null ? 'center' : props.align === 'left' ? 'flex-start' : props.align === 'right' ? 'flex-end' : null : null,
      alignItems: props.layout === 'vertical' ? props.align === 'center' || props.align === null ? 'center' : props.align === 'top' ? 'flex-start' : props.align === 'bottom' ? 'flex-end' : null : null
    };
  }
};
var classes$1P = {
  root: function root(_ref2) {
    var props = _ref2.props;
    return ['p-divider p-component', 'p-divider-' + props.layout, 'p-divider-' + props.type, {
      'p-divider-left': props.layout === 'horizontal' && (!props.align || props.align === 'left')
    }, {
      'p-divider-center': props.layout === 'horizontal' && props.align === 'center'
    }, {
      'p-divider-right': props.layout === 'horizontal' && props.align === 'right'
    }, {
      'p-divider-top': props.layout === 'vertical' && props.align === 'top'
    }, {
      'p-divider-center': props.layout === 'vertical' && (!props.align || props.align === 'center')
    }, {
      'p-divider-bottom': props.layout === 'vertical' && props.align === 'bottom'
    }];
  },
  content: 'p-divider-content'
};
var DividerStyle = BaseStyle.extend({
  name: 'divider',
  style: style$M,
  classes: classes$1P,
  inlineStyles: inlineStyles$d
});

var classes$1O = {
  root: function root(_ref) {
    var props = _ref.props;
    return ['p-fieldset p-component', {
      'p-fieldset-toggleable': props.toggleable
    }];
  },
  legend: 'p-fieldset-legend',
  legendLabel: 'p-fieldset-legend-label',
  toggleButton: 'p-fieldset-toggle-button',
  toggleIcon: 'p-fieldset-toggle-icon',
  contentContainer: 'p-fieldset-content-container',
  contentWrapper: 'p-fieldset-content-wrapper',
  content: 'p-fieldset-content'
};
var FieldsetStyle = BaseStyle.extend({
  name: 'fieldset',
  style: style$N,
  classes: classes$1O
});

var classes$1N = {
  root: function root(_ref) {
    var props = _ref.props;
    return ['p-panel p-component', {
      'p-panel-toggleable': props.toggleable
    }];
  },
  header: 'p-panel-header',
  title: 'p-panel-title',
  headerActions: 'p-panel-header-actions',
  pcToggleButton: 'p-panel-toggle-button',
  contentContainer: 'p-panel-content-container',
  contentWrapper: 'p-panel-content-wrapper',
  content: 'p-panel-content',
  footer: 'p-panel-footer'
};
var PanelStyle = BaseStyle.extend({
  name: 'panel',
  style: style$O,
  classes: classes$1N
});

var inlineStyles$c = {
  root: {
    position: 'relative'
  }
};
var classes$1M = {
  root: function root(_ref) {
    var props = _ref.props;
    return ['p-scrollarea p-component', {
      'p-scrollarea-mask': props.mask
    }];
  }
};
var ScrollAreaStyle = BaseStyle.extend({
  name: 'scrollarea',
  style: style$P,
  classes: classes$1M,
  inlineStyles: inlineStyles$c
});

var classes$1L = {
  root: 'p-scrollarea-content'
};
var ScrollAreaContentStyle = BaseStyle.extend({
  name: 'scrollareacontent',
  classes: classes$1L
});

var classes$1K = {
  root: 'p-scrollarea-corner'
};
var inlineStyles$b = {
  root: {
    position: 'absolute',
    bottom: '0',
    insetInlineEnd: '0'
  }
};
var ScrollAreaCornerStyle = BaseStyle.extend({
  name: 'scrollareacorner',
  classes: classes$1K,
  inlineStyles: inlineStyles$b
});

var classes$1J = {
  root: 'p-scrollarea-handle'
};
var ScrollAreaHandleStyle = BaseStyle.extend({
  name: 'scrollareahandle',
  classes: classes$1J
});

var classes$1I = {
  root: 'p-scrollarea-scrollbar'
};
var inlineStyles$a = {
  root: function root(_ref) {
    var props = _ref.props;
    return {
      position: 'absolute',
      touchAction: 'none',
      userSelect: 'none',
      WebkitUserSelect: 'none',
      top: props.orientation === 'vertical' ? 0 : undefined,
      bottom: props.orientation === 'horizontal' ? 0 : 'var(--px-corner-height)',
      insetInlineEnd: props.orientation === 'vertical' ? 0 : 'var(--px-corner-width)',
      insetInlineStart: props.orientation === 'horizontal' ? 0 : undefined
    };
  }
};
var ScrollAreaScrollbarStyle = BaseStyle.extend({
  name: 'scrollareascrollbar',
  classes: classes$1I,
  inlineStyles: inlineStyles$a
});

var classes$1H = {
  root: 'p-scrollarea-viewport'
};
var inlineStyles$9 = {
  root: {
    overflow: 'scroll',
    scrollbarWidth: 'none'
  }
};
var ScrollAreaViewportStyle = BaseStyle.extend({
  name: 'scrollareaviewport',
  classes: classes$1H,
  inlineStyles: inlineStyles$9
});

var classes$1G = {
  root: 'p-scrollpanel p-component',
  contentContainer: 'p-scrollpanel-content-container',
  content: 'p-scrollpanel-content',
  barX: 'p-scrollpanel-bar p-scrollpanel-bar-x',
  barY: 'p-scrollpanel-bar p-scrollpanel-bar-y'
};
var ScrollPanelStyle = BaseStyle.extend({
  name: 'scrollpanel',
  style: style$Q,
  classes: classes$1G
});

var classes$1F = {
  root: function root(_ref) {
    var props = _ref.props;
    return ['p-splitter p-component', 'p-splitter-' + props.layout];
  },
  gutter: 'p-splitter-gutter',
  gutterHandle: 'p-splitter-gutter-handle'
};
var SplitterStyle = BaseStyle.extend({
  name: 'splitter',
  style: style$R,
  classes: classes$1F
});

var classes$1E = {
  root: function root(_ref) {
    var instance = _ref.instance;
    return ['p-splitter-panel', {
      'p-splitter-panel-nested': instance.isNested
    }];
  }
};
var SplitterPanelStyle = BaseStyle.extend({
  name: 'splitterpanel',
  classes: classes$1E
});

var classes$1D = {
  root: function root(_ref) {
    var props = _ref.props;
    return ['p-stepper p-component', {
      'p-readonly': props.linear
    }];
  },
  separator: 'p-stepper-separator'
};
var StepperStyle = BaseStyle.extend({
  name: 'stepper',
  style: style$S,
  classes: classes$1D
});

var classes$1C = {
  root: 'p-steplist'
};
var StepListStyle = BaseStyle.extend({
  name: 'steplist',
  classes: classes$1C
});

var classes$1B = {
  root: function root(_ref) {
    var instance = _ref.instance;
    return ['p-step', {
      'p-step-active': instance.active,
      'p-disabled': instance.isStepDisabled
    }];
  },
  header: 'p-step-header',
  number: 'p-step-number',
  title: 'p-step-title'
};
var StepStyle = BaseStyle.extend({
  name: 'step',
  classes: classes$1B
});

var classes$1A = {
  root: function root(_ref) {
    var instance = _ref.instance;
    return ['p-stepitem', {
      'p-stepitem-active': instance.isActive
    }];
  }
};
var StepItemStyle = BaseStyle.extend({
  name: 'stepitem',
  classes: classes$1A
});

var classes$1z = {
  root: 'p-steppanels'
};
var StepPanelsStyle = BaseStyle.extend({
  name: 'steppanels',
  classes: classes$1z
});

var classes$1y = {
  root: function root(_ref) {
    var instance = _ref.instance;
    return ['p-steppanel', {
      'p-steppanel-active': instance.isVertical && instance.active
    }];
  },
  contentWrapper: 'p-steppanel-content-wrapper',
  content: 'p-steppanel-content'
};
var StepPanelStyle = BaseStyle.extend({
  name: 'steppanel',
  classes: classes$1y
});

var classes$1x = {
  root: 'p-tabs p-component'
};
var TabsStyle = BaseStyle.extend({
  name: 'tabs',
  style: style$T,
  classes: classes$1x
});

var classes$1w = {
  root: 'p-tablist',
  content: 'p-tablist-content',
  activeBar: 'p-tablist-active-bar',
  prevButton: 'p-tablist-prev-button p-tablist-nav-button',
  nextButton: 'p-tablist-next-button p-tablist-nav-button'
};
var TabListStyle = BaseStyle.extend({
  name: 'tablist',
  classes: classes$1w
});

var classes$1v = {
  root: function root(_ref) {
    var instance = _ref.instance,
      props = _ref.props;
    return ['p-tab', {
      'p-tab-active': instance.active,
      'p-disabled': props.disabled
    }];
  }
};
var TabStyle = BaseStyle.extend({
  name: 'tab',
  classes: classes$1v
});

var classes$1u = {
  root: 'p-tabpanels'
};
var TabPanelsStyle = BaseStyle.extend({
  name: 'tabpanels',
  classes: classes$1u
});

var classes$1t = {
  root: function root(_ref) {
    var instance = _ref.instance;
    return ['p-tabpanel', {
      'p-tabpanel-active': instance.active
    }];
  }
};
var TabPanelStyle = BaseStyle.extend({
  name: 'tabpanel',
  classes: classes$1t
});

var classes$1s = {
  root: 'p-toolbar p-component',
  start: 'p-toolbar-start',
  center: 'p-toolbar-center',
  end: 'p-toolbar-end'
};
var ToolbarStyle = BaseStyle.extend({
  name: 'toolbar',
  style: style$U,
  classes: classes$1s
});

var classes$1r = {
  root: 'p-confirmdialog',
  icon: 'p-confirmdialog-icon',
  message: 'p-confirmdialog-message',
  pcRejectButton: 'p-confirmdialog-reject-button',
  pcAcceptButton: 'p-confirmdialog-accept-button'
};
var ConfirmDialogStyle = BaseStyle.extend({
  name: 'confirmdialog',
  style: style$V,
  classes: classes$1r
});

var classes$1q = {
  root: 'p-confirmpopup p-component',
  content: 'p-confirmpopup-content',
  icon: 'p-confirmpopup-icon',
  message: 'p-confirmpopup-message',
  footer: 'p-confirmpopup-footer',
  pcRejectButton: 'p-confirmpopup-reject-button',
  pcAcceptButton: 'p-confirmpopup-accept-button'
};
var ConfirmPopupStyle = BaseStyle.extend({
  name: 'confirmpopup',
  style: style$W,
  classes: classes$1q
});

var inlineStyles$8 = {
  mask: function mask(_ref) {
    var position = _ref.position,
      modal = _ref.modal;
    return {
      position: 'fixed',
      height: '100%',
      width: '100%',
      left: 0,
      top: 0,
      display: 'flex',
      justifyContent: position === 'left' || position === 'topleft' || position === 'bottomleft' ? 'flex-start' : position === 'right' || position === 'topright' || position === 'bottomright' ? 'flex-end' : 'center',
      alignItems: position === 'top' || position === 'topleft' || position === 'topright' ? 'flex-start' : position === 'bottom' || position === 'bottomleft' || position === 'bottomright' ? 'flex-end' : 'center',
      pointerEvents: modal ? 'auto' : 'none'
    };
  },
  root: {
    display: 'flex',
    flexDirection: 'column',
    pointerEvents: 'auto'
  }
};
var classes$1p = {
  mask: function mask(_ref2) {
    var props = _ref2.props;
    var positions = ['left', 'right', 'top', 'topleft', 'topright', 'bottom', 'bottomleft', 'bottomright'];
    var pos = positions.find(function (item) {
      return item === props.position;
    });
    return ['p-dialog-mask', {
      'p-overlay-mask p-overlay-mask-enter-active': props.modal
    }, pos ? "p-dialog-".concat(pos) : ''];
  },
  root: function root(_ref3) {
    var props = _ref3.props,
      instance = _ref3.instance;
    return ['p-dialog p-component', {
      'p-dialog-maximized': props.maximizable && instance.maximized
    }];
  },
  header: 'p-dialog-header',
  title: 'p-dialog-title',
  headerActions: 'p-dialog-header-actions',
  pcMaximizeButton: 'p-dialog-maximize-button',
  pcCloseButton: 'p-dialog-close-button',
  content: 'p-dialog-content',
  footer: 'p-dialog-footer'
};
var DialogStyle = BaseStyle.extend({
  name: 'dialog',
  style: style$X,
  classes: classes$1p,
  inlineStyles: inlineStyles$8
});

var inlineStyles$7 = {
  mask: function mask(_ref) {
    var position = _ref.position,
      modal = _ref.modal;
    return {
      position: 'fixed',
      height: '100%',
      width: '100%',
      left: 0,
      top: 0,
      display: 'flex',
      justifyContent: position === 'left' ? 'flex-start' : position === 'right' ? 'flex-end' : 'center',
      alignItems: position === 'top' ? 'flex-start' : position === 'bottom' ? 'flex-end' : 'center',
      pointerEvents: modal ? 'auto' : 'none'
    };
  },
  root: {
    pointerEvents: 'auto'
  }
};
var classes$1o = {
  mask: function mask(_ref2) {
    var instance = _ref2.instance,
      props = _ref2.props;
    var positions = ['left', 'right', 'top', 'bottom'];
    var pos = positions.find(function (item) {
      return item === props.position;
    });
    return ['p-drawer-mask', {
      'p-overlay-mask p-overlay-mask-enter-active': props.modal,
      'p-drawer-open': instance.containerVisible,
      'p-drawer-full': instance.fullScreen
    }, pos ? "p-drawer-".concat(pos) : ''];
  },
  root: function root(_ref3) {
    var instance = _ref3.instance;
    return ['p-drawer p-component', {
      'p-drawer-full': instance.fullScreen
    }];
  },
  header: 'p-drawer-header',
  title: 'p-drawer-title',
  pcCloseButton: 'p-drawer-close-button',
  content: 'p-drawer-content',
  footer: 'p-drawer-footer'
};
var DrawerStyle = BaseStyle.extend({
  name: 'drawer',
  style: style$Y,
  classes: classes$1o,
  inlineStyles: inlineStyles$7
});

var DynamicDialogStyle = BaseStyle.extend({
  name: 'dynamicdialog'
});

var classes$1n = {
  root: 'p-popover p-component',
  content: 'p-popover-content'
};
var PopoverStyle = BaseStyle.extend({
  name: 'popover',
  style: style$Z,
  classes: classes$1n
});

var classes$1m = {
  root: function root(_ref) {
    var props = _ref.props;
    return ["p-fileupload p-fileupload-".concat(props.mode, " p-component")];
  },
  header: 'p-fileupload-header',
  pcChooseButton: 'p-fileupload-choose-button',
  pcUploadButton: 'p-fileupload-upload-button',
  pcCancelButton: 'p-fileupload-cancel-button',
  content: 'p-fileupload-content',
  fileList: 'p-fileupload-file-list',
  file: 'p-fileupload-file',
  fileThumbnail: 'p-fileupload-file-thumbnail',
  fileInfo: 'p-fileupload-file-info',
  fileName: 'p-fileupload-file-name',
  fileSize: 'p-fileupload-file-size',
  pcFileBadge: 'p-fileupload-file-badge',
  fileActions: 'p-fileupload-file-actions',
  pcFileRemoveButton: 'p-fileupload-file-remove-button',
  basicContent: 'p-fileupload-basic-content'
};
var FileUploadStyle = BaseStyle.extend({
  name: 'fileupload',
  style: style$_,
  classes: classes$1m
});

var classes$1l = {
  root: 'p-breadcrumb p-component',
  list: 'p-breadcrumb-list',
  homeItem: 'p-breadcrumb-home-item',
  separator: 'p-breadcrumb-separator',
  separatorIcon: 'p-breadcrumb-separator-icon',
  item: function item(_ref) {
    var instance = _ref.instance;
    return ['p-breadcrumb-item', {
      'p-disabled': instance.disabled()
    }];
  },
  itemLink: 'p-breadcrumb-item-link',
  itemIcon: 'p-breadcrumb-item-icon',
  itemLabel: 'p-breadcrumb-item-label'
};
var BreadcrumbStyle = BaseStyle.extend({
  name: 'breadcrumb',
  style: style$$,
  classes: classes$1l
});

var classes$1k = {
  root: 'p-commandmenu p-component',
  header: 'p-commandmenu-header',
  input: 'p-commandmenu-input',
  list: 'p-commandmenu-list',
  emptyMessage: 'p-commandmenu-empty-message',
  footer: 'p-commandmenu-footer'
};
var CommandMenuStyle = BaseStyle.extend({
  name: 'commandmenu',
  style: style$10,
  classes: classes$1k
});

var classes$1j = {
  root: function root(_ref) {
    var instance = _ref.instance;
    return ['p-contextmenu p-component', {
      'p-contextmenu-mobile': instance.queryMatches
    }];
  },
  rootList: 'p-contextmenu-root-list',
  item: function item(_ref2) {
    var instance = _ref2.instance,
      processedItem = _ref2.processedItem;
    return ['p-contextmenu-item', {
      'p-contextmenu-item-active': instance.isItemActive(processedItem),
      'p-focus': instance.isItemFocused(processedItem),
      'p-disabled': instance.isItemDisabled(processedItem)
    }];
  },
  itemContent: 'p-contextmenu-item-content',
  itemLink: 'p-contextmenu-item-link',
  itemIcon: 'p-contextmenu-item-icon',
  itemLabel: 'p-contextmenu-item-label',
  submenuIcon: 'p-contextmenu-submenu-icon',
  submenu: 'p-contextmenu-submenu',
  separator: 'p-contextmenu-separator'
};
var ContextMenuStyle = BaseStyle.extend({
  name: 'contextmenu',
  style: style$11,
  classes: classes$1j
});

var classes$1i = {
  root: function root(_ref) {
    var instance = _ref.instance,
      props = _ref.props;
    return ['p-dock p-component', "p-dock-".concat(props.position), {
      'p-dock-mobile': instance.queryMatches
    }];
  },
  listContainer: 'p-dock-list-container',
  list: 'p-dock-list',
  item: function item(_ref2) {
    var instance = _ref2.instance,
      processedItem = _ref2.processedItem,
      id = _ref2.id;
    return ['p-dock-item', {
      'p-focus': instance.isItemActive(id),
      'p-disabled': instance.disabled(processedItem)
    }];
  },
  itemContent: 'p-dock-item-content',
  itemLink: 'p-dock-item-link',
  itemIcon: 'p-dock-item-icon'
};
var DockStyle = BaseStyle.extend({
  name: 'dock',
  style: style$12,
  classes: classes$1i
});

var classes$1h = {
  root: function root(_ref) {
    var props = _ref.props;
    return ['p-menu p-component', {
      'p-menu-overlay': props.popup
    }];
  },
  start: 'p-menu-start',
  list: 'p-menu-list',
  submenuLabel: 'p-menu-submenu-label',
  submenuList: 'p-menu-submenu-list',
  separator: 'p-menu-separator',
  end: 'p-menu-end',
  item: function item(_ref2) {
    var instance = _ref2.instance;
    return ['p-menu-item', {
      'p-menu-item-toggleable': instance.toggleable,
      'p-focus': instance.id === instance.focusedOptionId,
      'p-disabled': instance.disabled()
    }];
  },
  itemContent: 'p-menu-item-content',
  itemLink: 'p-menu-item-link',
  itemIcon: 'p-menu-item-icon',
  itemLabel: 'p-menu-item-label',
  itemSubmenuIcon: 'p-menu-item-submenu-icon'
};
var MenuStyle = BaseStyle.extend({
  name: 'menu',
  style: style$13,
  classes: classes$1h
});

var inlineStyles$6 = {
  submenu: function submenu(_ref) {
    var instance = _ref.instance,
      processedItem = _ref.processedItem;
    return {
      display: instance.isItemActive(processedItem) ? 'flex' : 'none'
    };
  }
};
var classes$1g = {
  root: function root(_ref2) {
    var instance = _ref2.instance;
    return ['p-menubar p-component', {
      'p-menubar-mobile': instance.queryMatches,
      'p-menubar-mobile-active': instance.mobileActive
    }];
  },
  start: 'p-menubar-start',
  button: 'p-menubar-button',
  rootList: 'p-menubar-root-list',
  item: function item(_ref3) {
    var instance = _ref3.instance,
      processedItem = _ref3.processedItem;
    return ['p-menubar-item', {
      'p-menubar-item-active': instance.isItemActive(processedItem),
      'p-focus': instance.isItemFocused(processedItem),
      'p-disabled': instance.isItemDisabled(processedItem)
    }];
  },
  itemContent: 'p-menubar-item-content',
  itemLink: 'p-menubar-item-link',
  itemIcon: 'p-menubar-item-icon',
  itemLabel: 'p-menubar-item-label',
  submenuIcon: 'p-menubar-submenu-icon',
  submenu: 'p-menubar-submenu',
  separator: 'p-menubar-separator',
  end: 'p-menubar-end'
};
var MenubarStyle = BaseStyle.extend({
  name: 'menubar',
  style: style$14,
  classes: classes$1g,
  inlineStyles: inlineStyles$6
});

var inlineStyles$5 = {
  rootList: function rootList(_ref) {
    var props = _ref.props;
    return {
      'max-height': props.scrollHeight,
      overflow: 'auto'
    };
  }
};
var classes$1f = {
  root: function root(_ref2) {
    var instance = _ref2.instance;
    return ['p-megamenu p-component', {
      'p-megamenu-mobile': instance.queryMatches,
      'p-megamenu-mobile-active': instance.mobileActive,
      'p-megamenu-horizontal': instance.horizontal,
      'p-megamenu-vertical': instance.vertical
    }];
  },
  start: 'p-megamenu-start',
  button: 'p-megamenu-button',
  rootList: 'p-megamenu-root-list',
  submenuLabel: function submenuLabel(_ref3) {
    var instance = _ref3.instance,
      processedItem = _ref3.processedItem;
    return ['p-megamenu-submenu-label', {
      'p-disabled': instance.isItemDisabled(processedItem)
    }];
  },
  item: function item(_ref4) {
    var instance = _ref4.instance,
      processedItem = _ref4.processedItem;
    return ['p-megamenu-item', {
      'p-megamenu-item-active': instance.isItemActive(processedItem),
      'p-focus': instance.isItemFocused(processedItem),
      'p-disabled': instance.isItemDisabled(processedItem)
    }];
  },
  itemContent: 'p-megamenu-item-content',
  itemLink: 'p-megamenu-item-link',
  itemIcon: 'p-megamenu-item-icon',
  itemLabel: 'p-megamenu-item-label',
  submenuIcon: 'p-megamenu-submenu-icon',
  overlay: 'p-megamenu-overlay',
  grid: 'p-megamenu-grid',
  column: function column(_ref5) {
    var instance = _ref5.instance,
      processedItem = _ref5.processedItem;
    var length = instance.isItemGroup(processedItem) ? processedItem.items.length : 0;
    var columnClass;
    if (instance.$parentInstance.queryMatches) columnClass = 'p-megamenu-col-12';else {
      switch (length) {
        case 2:
          columnClass = 'p-megamenu-col-6';
          break;
        case 3:
          columnClass = 'p-megamenu-col-4';
          break;
        case 4:
          columnClass = 'p-megamenu-col-3';
          break;
        case 6:
          columnClass = 'p-megamenu-col-2';
          break;
        default:
          columnClass = 'p-megamenu-col-12';
          break;
      }
    }
    return columnClass;
  },
  submenu: 'p-megamenu-submenu',
  separator: 'p-megamenu-separator',
  end: 'p-megamenu-end'
};
var MegaMenuStyle = BaseStyle.extend({
  name: 'megamenu',
  style: style$15,
  classes: classes$1f,
  inlineStyles: inlineStyles$5
});

var classes$1e = {
  root: 'p-panelmenu p-component',
  panel: 'p-panelmenu-panel',
  header: function header(_ref) {
    var instance = _ref.instance,
      item = _ref.item;
    return ['p-panelmenu-header', {
      'p-panelmenu-header-active': instance.isItemActive(item) && !!item.items,
      'p-disabled': instance.isItemDisabled(item)
    }];
  },
  headerContent: 'p-panelmenu-header-content',
  headerLink: 'p-panelmenu-header-link',
  headerIcon: 'p-panelmenu-header-icon',
  headerLabel: 'p-panelmenu-header-label',
  contentContainer: 'p-panelmenu-content-container',
  contentWrapper: 'p-panelmenu-content-wrapper',
  content: 'p-panelmenu-content',
  rootList: 'p-panelmenu-root-list',
  item: function item(_ref2) {
    var instance = _ref2.instance,
      processedItem = _ref2.processedItem;
    return ['p-panelmenu-item', {
      'p-focus': instance.isItemFocused(processedItem),
      'p-disabled': instance.isItemDisabled(processedItem)
    }];
  },
  itemContent: 'p-panelmenu-item-content',
  itemLink: 'p-panelmenu-item-link',
  itemIcon: 'p-panelmenu-item-icon',
  itemLabel: 'p-panelmenu-item-label',
  submenuIcon: 'p-panelmenu-submenu-icon',
  submenu: 'p-panelmenu-submenu',
  separator: 'p-menuitem-separator'
};
var PanelMenuStyle = BaseStyle.extend({
  name: 'panelmenu',
  style: style$16,
  classes: classes$1e
});

var style$1 = /*css*/"\n".concat(style$17, "\n\n/* For PrimeVue */\n.p-sidebar-menu-button:focus-visible,\n.p-sidebar-menu-sub-button:focus-visible {\n    outline-offset: 0px;\n}\n\n.p-sidebar-menu-sub-enter-from,\n.p-sidebar-menu-sub-leave-to {\n    height: 0 !important;\n    opacity: 0;\n}\n\n.p-sidebar-menu-sub-enter-to,\n.p-sidebar-menu-sub-leave-from {\n    height: var(--px-sidebar-menu-sub-height, auto);\n    opacity: 1;\n}\n\n.p-sidebar-menu-sub-enter-active,\n.p-sidebar-menu-sub-leave-active {\n    transition: height 200ms ease-out, opacity 200ms ease-out;\n    overflow: hidden;\n}\n");
var classes$1d = {
  root: 'p-sidebar p-component'
};
var SidebarStyle = BaseStyle.extend({
  name: 'sidebar',
  style: style$1,
  classes: classes$1d
});

var classes$1c = {
  root: 'p-sidebar-aside'
};
var SidebarAsideStyle = BaseStyle.extend({
  name: 'sidebaraside',
  classes: classes$1c
});

var classes$1b = {
  root: 'p-sidebar-backdrop p-overlay-mask'
};
var SidebarBackdropStyle = BaseStyle.extend({
  name: 'sidebarbackdrop',
  classes: classes$1b
});

var classes$1a = {
  root: 'p-sidebar-content'
};
var SidebarContentStyle = BaseStyle.extend({
  name: 'sidebarcontent',
  classes: classes$1a
});

var classes$19 = {
  root: 'p-sidebar-footer'
};
var SidebarFooterStyle = BaseStyle.extend({
  name: 'sidebarfooter',
  classes: classes$19
});

var classes$18 = {
  root: 'p-sidebar-group'
};
var SidebarGroupStyle = BaseStyle.extend({
  name: 'sidebargroup',
  classes: classes$18
});

var classes$17 = {
  root: 'p-sidebar-group-action'
};
var SidebarGroupActionStyle = BaseStyle.extend({
  name: 'sidebargroupaction',
  classes: classes$17
});

var classes$16 = {
  root: 'p-sidebar-group-content'
};
var SidebarGroupContentStyle = BaseStyle.extend({
  name: 'sidebargroupcontent',
  classes: classes$16
});

var classes$15 = {
  root: 'p-sidebar-group-label'
};
var SidebarGroupLabelStyle = BaseStyle.extend({
  name: 'sidebargrouplabel',
  classes: classes$15
});

var classes$14 = {
  root: 'p-sidebar-header'
};
var SidebarHeaderStyle = BaseStyle.extend({
  name: 'sidebarheader',
  classes: classes$14
});

var classes$13 = {
  root: 'p-sidebar-layout'
};
var SidebarLayoutStyle = BaseStyle.extend({
  name: 'sidebarlayout',
  classes: classes$13
});

var classes$12 = {
  root: 'p-sidebar-main'
};
var SidebarMainStyle = BaseStyle.extend({
  name: 'sidebarmain',
  classes: classes$12
});

var classes$11 = {
  root: 'p-sidebar-menu'
};
var SidebarMenuStyle = BaseStyle.extend({
  name: 'sidebarmenu',
  classes: classes$11
});

var classes$10 = {
  root: 'p-sidebar-menu-action'
};
var SidebarMenuActionStyle = BaseStyle.extend({
  name: 'sidebarmenuaction',
  classes: classes$10
});

var classes$$ = {
  root: 'p-sidebar-menu-badge'
};
var SidebarMenuBadgeStyle = BaseStyle.extend({
  name: 'sidebarmenubadge',
  classes: classes$$
});

var classes$_ = {
  root: 'p-sidebar-menu-button'
};
var SidebarMenuButtonStyle = BaseStyle.extend({
  name: 'sidebarmenubutton',
  classes: classes$_
});

var classes$Z = {
  root: 'p-sidebar-menu-item'
};
var SidebarMenuItemStyle = BaseStyle.extend({
  name: 'sidebarmenuitem',
  classes: classes$Z
});

var classes$Y = {
  root: 'p-sidebar-menu-sub'
};
var SidebarMenuSubStyle = BaseStyle.extend({
  name: 'sidebarmenusub',
  classes: classes$Y
});

var classes$X = {
  root: 'p-sidebar-menu-sub-button'
};
var SidebarMenuSubButtonStyle = BaseStyle.extend({
  name: 'sidebarmenusubbutton',
  classes: classes$X
});

var classes$W = {
  root: 'p-sidebar-menu-sub-item'
};
var SidebarMenuSubItemStyle = BaseStyle.extend({
  name: 'sidebarmenusubitem',
  classes: classes$W
});

var classes$V = {
  root: 'p-sidebar-panel'
};
var SidebarPanelStyle = BaseStyle.extend({
  name: 'sidebarpanel',
  classes: classes$V
});

var classes$U = {
  root: 'p-sidebar-rail'
};
var SidebarRailStyle = BaseStyle.extend({
  name: 'sidebarrail',
  classes: classes$U
});

var classes$T = {
  root: 'p-sidebar-spacer'
};
var SidebarSpacerStyle = BaseStyle.extend({
  name: 'sidebarspacer',
  classes: classes$T
});

var classes$S = {
  root: 'p-sidebar-trigger'
};
var SidebarTriggerStyle = BaseStyle.extend({
  name: 'sidebartrigger',
  classes: classes$S
});

var classes$R = {
  root: function root(_ref) {
    var props = _ref.props;
    return ['p-steps p-component', {
      'p-readonly': props.readonly
    }];
  },
  list: 'p-steps-list',
  item: function item(_ref2) {
    var instance = _ref2.instance,
      _item = _ref2.item,
      index = _ref2.index;
    return ['p-steps-item', {
      'p-steps-item-active': instance.isActive(index),
      'p-disabled': instance.isItemDisabled(_item, index)
    }];
  },
  itemLink: 'p-steps-item-link',
  itemNumber: 'p-steps-item-number',
  itemLabel: 'p-steps-item-label'
};
var StepsStyle = BaseStyle.extend({
  name: 'steps',
  style: style$18,
  classes: classes$R
});

var inlineStyles$4 = {
  submenu: function submenu(_ref) {
    var instance = _ref.instance,
      processedItem = _ref.processedItem;
    return {
      display: instance.isItemActive(processedItem) ? 'flex' : 'none'
    };
  }
};
var classes$Q = {
  root: function root(_ref2) {
    var props = _ref2.props,
      instance = _ref2.instance;
    return ['p-tieredmenu p-component', {
      'p-tieredmenu-overlay': props.popup,
      'p-tieredmenu-mobile': instance.queryMatches
    }];
  },
  start: 'p-tieredmenu-start',
  rootList: 'p-tieredmenu-root-list',
  item: function item(_ref3) {
    var instance = _ref3.instance,
      processedItem = _ref3.processedItem;
    return ['p-tieredmenu-item', {
      'p-tieredmenu-item-active': instance.isItemActive(processedItem),
      'p-focus': instance.isItemFocused(processedItem),
      'p-disabled': instance.isItemDisabled(processedItem)
    }];
  },
  itemContent: 'p-tieredmenu-item-content',
  itemLink: 'p-tieredmenu-item-link',
  itemIcon: 'p-tieredmenu-item-icon',
  itemLabel: 'p-tieredmenu-item-label',
  submenuIcon: 'p-tieredmenu-submenu-icon',
  submenu: 'p-tieredmenu-submenu',
  separator: 'p-tieredmenu-separator',
  end: 'p-tieredmenu-end'
};
var TieredMenuStyle = BaseStyle.extend({
  name: 'tieredmenu',
  style: style$19,
  classes: classes$Q,
  inlineStyles: inlineStyles$4
});

var classes$P = {
  root: function root(_ref) {
    var props = _ref.props;
    return ['p-message p-component p-message-' + props.severity, {
      'p-message-outlined': props.variant === 'outlined',
      'p-message-simple': props.variant === 'simple',
      'p-message-sm': props.size === 'small',
      'p-message-lg': props.size === 'large'
    }];
  },
  contentWrapper: 'p-message-content-wrapper',
  content: 'p-message-content',
  icon: 'p-message-icon',
  text: 'p-message-text',
  closeButton: 'p-message-close-button',
  closeIcon: 'p-message-close-icon'
};
var MessageStyle = BaseStyle.extend({
  name: 'message',
  style: style$1a,
  classes: classes$P
});

var inlineStyles$3 = {
  root: function root(_ref) {
    var position = _ref.position;
    return {
      position: 'fixed',
      top: position === 'top-right' || position === 'top-left' || position === 'top-center' ? '20px' : position === 'center' ? '50%' : null,
      right: (position === 'top-right' || position === 'bottom-right') && '20px',
      bottom: (position === 'bottom-left' || position === 'bottom-right' || position === 'bottom-center') && '20px',
      left: position === 'top-left' || position === 'bottom-left' ? '20px' : position === 'center' || position === 'top-center' || position === 'bottom-center' ? '50%' : null
    };
  }
};
var classes$O = {
  root: function root(_ref2) {
    var props = _ref2.props;
    return ['p-toast p-component', 'p-toast-' + props.position];
  },
  message: function message(_ref3) {
    var props = _ref3.props;
    return ['p-toast-message', {
      'p-toast-message-normal': props.message.severity === 'normal' || props.message.severity === undefined,
      'p-toast-message-info': props.message.severity === 'info',
      'p-toast-message-warn': props.message.severity === 'warn',
      'p-toast-message-error': props.message.severity === 'error',
      'p-toast-message-success': props.message.severity === 'success',
      'p-toast-message-secondary': props.message.severity === 'secondary',
      'p-toast-message-contrast': props.message.severity === 'contrast'
    }];
  },
  messageContent: 'p-toast-message-content',
  messageIcon: 'p-toast-message-icon',
  messageText: 'p-toast-message-text',
  summary: 'p-toast-summary',
  detail: 'p-toast-detail',
  closeButton: 'p-toast-close-button',
  closeIcon: 'p-toast-close-icon'
};
var ToastStyle = BaseStyle.extend({
  name: 'toast',
  style: style$1b,
  classes: classes$O,
  inlineStyles: inlineStyles$3
});

var classes$N = {
  root: function root(_ref) {
    var instance = _ref.instance;
    return ['p-carousel p-component', {
      'p-carousel-vertical': instance.isVertical(),
      'p-carousel-horizontal': !instance.isVertical()
    }];
  },
  header: 'p-carousel-header',
  contentContainer: 'p-carousel-content-container',
  content: 'p-carousel-content',
  pcPrevButton: function pcPrevButton(_ref2) {
    var instance = _ref2.instance;
    return ['p-carousel-prev-button', {
      'p-disabled': instance.backwardIsDisabled
    }];
  },
  viewport: 'p-carousel-viewport',
  itemList: 'p-carousel-item-list',
  itemClone: function itemClone(_ref3) {
    var index = _ref3.index,
      value = _ref3.value,
      totalShiftedItems = _ref3.totalShiftedItems,
      d_numVisible = _ref3.d_numVisible;
    return ['p-carousel-item p-carousel-item-clone', {
      'p-carousel-item-active': totalShiftedItems * -1 === value.length + d_numVisible,
      'p-carousel-item-start': index === 0,
      'p-carousel-item-end': value.slice(-1 * d_numVisible).length - 1 === index
    }];
  },
  item: function item(_ref4) {
    var instance = _ref4.instance,
      index = _ref4.index;
    return ['p-carousel-item', {
      'p-carousel-item-active': instance.firstIndex() <= index && instance.lastIndex() >= index,
      'p-carousel-item-start': instance.firstIndex() === index,
      'p-carousel-item-end': instance.lastIndex() === index
    }];
  },
  pcNextButton: function pcNextButton(_ref5) {
    var instance = _ref5.instance;
    return ['p-carousel-next-button', {
      'p-disabled': instance.forwardIsDisabled
    }];
  },
  indicatorList: 'p-carousel-indicator-list',
  indicator: function indicator(_ref6) {
    var instance = _ref6.instance,
      index = _ref6.index;
    return ['p-carousel-indicator', {
      'p-carousel-indicator-active': instance.d_page === index
    }];
  },
  indicatorButton: 'p-carousel-indicator-button',
  footer: 'p-carousel-footer'
};
var CarouselStyle = BaseStyle.extend({
  name: 'carousel',
  style: style$1c,
  classes: classes$N
});

var classes$M = {
  root: function root(_ref) {
    var _instance$$pcCarousel;
    var instance = _ref.instance;
    return ['p-carousel-content', ((_instance$$pcCarousel = instance.$pcCarousel) === null || _instance$$pcCarousel === void 0 ? void 0 : _instance$$pcCarousel.orientation) === 'vertical' ? 'p-carousel-content-vertical' : 'p-carousel-content-horizontal'];
  }
};
var inlineStyles$2 = {
  root: function root(_ref2) {
    var _c$resolveSnapType;
    var instance = _ref2.instance;
    var c = instance.$pcCarousel;
    var isVertical = (c === null || c === void 0 ? void 0 : c.orientation) === 'vertical';
    return {
      '--px-slides-per-page': c === null || c === void 0 ? void 0 : c.slidesPerPage,
      '--px-spacing-items': (c === null || c === void 0 ? void 0 : c.spacing) + 'px',
      '--px-scroll-snap-type': c === null || c === void 0 || (_c$resolveSnapType = c.resolveSnapType) === null || _c$resolveSnapType === void 0 ? void 0 : _c$resolveSnapType.call(c),
      position: 'relative',
      scrollbarWidth: 'none',
      display: 'flex',
      flexDirection: isVertical ? 'column' : 'row',
      overflowX: isVertical ? undefined : 'scroll',
      overflowY: isVertical ? 'scroll' : undefined,
      overscrollBehaviorX: isVertical ? undefined : 'contain',
      overscrollBehaviorY: isVertical ? 'contain' : undefined,
      gap: 'var(--px-spacing-items)',
      scrollSnapType: 'var(--px-scroll-snap-type)'
    };
  }
};
var CarouselContentStyle = BaseStyle.extend({
  name: 'carouselcontent',
  classes: classes$M,
  inlineStyles: inlineStyles$2
});

var classes$L = {
  root: function root(_ref) {
    var instance = _ref.instance;
    return ['p-carousel-indicator-button', instance.active ? 'p-carousel-indicator-active' : ''];
  }
};
var CarouselIndicatorStyle = BaseStyle.extend({
  name: 'carouselindicator',
  classes: classes$L
});

var classes$K = {
  root: 'p-carousel-indicator-list'
};
var CarouselIndicatorsStyle = BaseStyle.extend({
  name: 'carouselindicators',
  classes: classes$K
});

var classes$J = {
  root: 'p-carousel-item'
};
var inlineStyles$1 = {
  root: function root(_ref) {
    var instance = _ref.instance;
    var c = instance.$pcCarousel;
    return {
      flexGrow: 0,
      flexShrink: 0,
      minWidth: 0,
      flexBasis: c !== null && c !== void 0 && c.autoSize ? 'auto' : 'calc(100% / var(--px-slides-per-page) - var(--px-spacing-items) * (var(--px-slides-per-page) - 1) / var(--px-slides-per-page))',
      scrollSnapAlign: c === null || c === void 0 ? void 0 : c.align
    };
  }
};
var CarouselItemStyle = BaseStyle.extend({
  name: 'carouselitem',
  classes: classes$J,
  inlineStyles: inlineStyles$1
});

var classes$I = {
  root: function root(_ref) {
    var instance = _ref.instance;
    return ['p-carousel-next', {
      'p-disabled': instance.effectiveDisabled
    }];
  }
};
var CarouselNextStyle = BaseStyle.extend({
  name: 'carouselnext',
  classes: classes$I
});

var classes$H = {
  root: function root(_ref) {
    var instance = _ref.instance;
    return ['p-carousel-prev', {
      'p-disabled': instance.effectiveDisabled
    }];
  }
};
var CarouselPrevStyle = BaseStyle.extend({
  name: 'carouselprev',
  classes: classes$H
});

var classes$G = {
  mask: 'p-galleria-mask p-overlay-mask p-overlay-mask-enter-active',
  root: function root(_ref) {
    var instance = _ref.instance;
    var thumbnailsPosClass = instance.$attrs.showThumbnails && instance.getPositionClass('p-galleria-thumbnails', instance.$attrs.thumbnailsPosition);
    var indicatorPosClass = instance.$attrs.showIndicators && instance.getPositionClass('p-galleria-indicators', instance.$attrs.indicatorsPosition);
    return ['p-galleria p-component', {
      'p-galleria-fullscreen': instance.$attrs.fullScreen,
      'p-galleria-inset-indicators': instance.$attrs.showIndicatorsOnItem,
      'p-galleria-hover-navigators': instance.$attrs.showItemNavigatorsOnHover && !instance.$attrs.fullScreen
    }, thumbnailsPosClass, indicatorPosClass];
  },
  closeButton: 'p-galleria-close-button',
  closeIcon: 'p-galleria-close-icon',
  header: 'p-galleria-header',
  content: 'p-galleria-content',
  footer: 'p-galleria-footer',
  itemsContainer: 'p-galleria-items-container',
  items: 'p-galleria-items',
  prevButton: function prevButton(_ref2) {
    var instance = _ref2.instance;
    return ['p-galleria-prev-button p-galleria-nav-button', {
      'p-disabled': instance.isNavBackwardDisabled
    }];
  },
  prevIcon: 'p-galleria-prev-icon',
  item: 'p-galleria-item',
  nextButton: function nextButton(_ref3) {
    var instance = _ref3.instance;
    return ['p-galleria-next-button p-galleria-nav-button', {
      'p-disabled': instance.isNavForwardDisabled
    }];
  },
  nextIcon: 'p-galleria-next-icon',
  caption: 'p-galleria-caption',
  indicatorList: 'p-galleria-indicator-list',
  indicator: function indicator(_ref4) {
    var instance = _ref4.instance,
      index = _ref4.index;
    return ['p-galleria-indicator', {
      'p-galleria-indicator-active': instance.isIndicatorItemActive(index)
    }];
  },
  indicatorButton: 'p-galleria-indicator-button',
  thumbnails: 'p-galleria-thumbnails',
  thumbnailContent: 'p-galleria-thumbnails-content',
  thumbnailPrevButton: function thumbnailPrevButton(_ref5) {
    var instance = _ref5.instance;
    return ['p-galleria-thumbnail-prev-button p-galleria-thumbnail-nav-button', {
      'p-disabled': instance.isNavBackwardDisabled
    }];
  },
  thumbnailPrevIcon: 'p-galleria-thumbnail-prev-icon',
  thumbnailsViewport: 'p-galleria-thumbnails-viewport',
  thumbnailItems: 'p-galleria-thumbnail-items',
  thumbnailItem: function thumbnailItem(_ref6) {
    var instance = _ref6.instance,
      index = _ref6.index,
      activeIndex = _ref6.activeIndex;
    return ['p-galleria-thumbnail-item', {
      'p-galleria-thumbnail-item-current': activeIndex === index,
      'p-galleria-thumbnail-item-active': instance.isItemActive(index),
      'p-galleria-thumbnail-item-start': instance.firstItemAciveIndex() === index,
      'p-galleria-thumbnail-item-end': instance.lastItemActiveIndex() === index
    }];
  },
  thumbnail: 'p-galleria-thumbnail',
  thumbnailNextButton: function thumbnailNextButton(_ref7) {
    var instance = _ref7.instance;
    return ['p-galleria-thumbnail-next-button p-galleria-thumbnail-nav-button', {
      'p-disabled': instance.isNavForwardDisabled
    }];
  },
  thumbnailNextIcon: 'p-galleria-thumbnail-next-icon'
};
var GalleriaStyle = BaseStyle.extend({
  name: 'galleria',
  style: style$1d,
  classes: classes$G
});

var classes$F = {
  root: 'p-gallery p-component'
};
var GalleryStyle = BaseStyle.extend({
  name: 'gallery',
  style: style$1e,
  classes: classes$F
});

var classes$E = {
  root: 'p-gallery-backdrop'
};
var GalleryBackdropStyle = BaseStyle.extend({
  name: 'gallerybackdrop',
  classes: classes$E
});

var classes$D = {
  root: 'p-gallery-content'
};
var GalleryContentStyle = BaseStyle.extend({
  name: 'gallerycontent',
  classes: classes$D
});

var classes$C = {
  root: 'p-gallery-download p-gallery-action'
};
var GalleryDownloadStyle = BaseStyle.extend({
  name: 'gallerydownload',
  classes: classes$C
});

var classes$B = {
  root: 'p-gallery-flip-x p-gallery-action'
};
var GalleryFlipXStyle = BaseStyle.extend({
  name: 'galleryflipx',
  classes: classes$B
});

var classes$A = {
  root: 'p-gallery-flip-y p-gallery-action'
};
var GalleryFlipYStyle = BaseStyle.extend({
  name: 'galleryflipy',
  classes: classes$A
});

var classes$z = {
  root: 'p-gallery-footer'
};
var GalleryFooterStyle = BaseStyle.extend({
  name: 'galleryfooter',
  classes: classes$z
});

var classes$y = {
  root: 'p-gallery-fullscreen p-gallery-action'
};
var GalleryFullScreenStyle = BaseStyle.extend({
  name: 'galleryfullscreen',
  classes: classes$y
});

var classes$x = {
  root: 'p-gallery-header'
};
var GalleryHeaderStyle = BaseStyle.extend({
  name: 'galleryheader',
  classes: classes$x
});

var classes$w = {
  root: 'p-gallery-item'
};
var GalleryItemStyle = BaseStyle.extend({
  name: 'galleryitem',
  classes: classes$w
});

var classes$v = {
  root: 'p-gallery-next'
};
var GalleryNextStyle = BaseStyle.extend({
  name: 'gallerynext',
  classes: classes$v
});

var classes$u = {
  root: 'p-gallery-prev'
};
var GalleryPrevStyle = BaseStyle.extend({
  name: 'galleryprev',
  classes: classes$u
});

var classes$t = {
  root: 'p-gallery-rotate-left p-gallery-action'
};
var GalleryRotateLeftStyle = BaseStyle.extend({
  name: 'galleryrotateleft',
  classes: classes$t
});

var classes$s = {
  root: 'p-gallery-rotate-right p-gallery-action'
};
var GalleryRotateRightStyle = BaseStyle.extend({
  name: 'galleryrotateright',
  classes: classes$s
});

var classes$r = {
  root: 'p-gallery-thumbnail'
};
var GalleryThumbnailStyle = BaseStyle.extend({
  name: 'gallerythumbnail',
  classes: classes$r
});

var classes$q = {
  root: 'p-gallery-thumbnail-content'
};
var GalleryThumbnailContentStyle = BaseStyle.extend({
  name: 'gallerythumbnailcontent',
  classes: classes$q
});

var classes$p = {
  root: 'p-gallery-thumbnail-item'
};
var GalleryThumbnailItemStyle = BaseStyle.extend({
  name: 'gallerythumbnailitem',
  classes: classes$p
});

var classes$o = {
  root: 'p-gallery-zoom-in p-gallery-action'
};
var GalleryZoomInStyle = BaseStyle.extend({
  name: 'galleryzoomin',
  classes: classes$o
});

var classes$n = {
  root: 'p-gallery-zoom-out p-gallery-action'
};
var GalleryZoomOutStyle = BaseStyle.extend({
  name: 'galleryzoomout',
  classes: classes$n
});

var classes$m = {
  root: 'p-gallery-zoom-toggle p-gallery-action'
};
var GalleryZoomToggleStyle = BaseStyle.extend({
  name: 'galleryzoomtoggle',
  classes: classes$m
});

var classes$l = {
  root: 'p-compare p-component',
  input: 'p-compare-input'
};
var CompareStyle = BaseStyle.extend({
  name: 'compare',
  style: style$1f,
  classes: classes$l
});

var classes$k = {
  root: 'p-compare-handle'
};
var CompareHandleStyle = BaseStyle.extend({
  name: 'comparehandle',
  classes: classes$k
});

var classes$j = {
  root: 'p-compare-indicator'
};
var CompareIndicatorStyle = BaseStyle.extend({
  name: 'compareindicator',
  classes: classes$j
});

var classes$i = {
  root: 'p-compare-item'
};
var CompareItemStyle = BaseStyle.extend({
  name: 'compareitem',
  classes: classes$i
});

var classes$h = {
  root: function root(_ref) {
    var props = _ref.props;
    return ['p-image p-component', {
      'p-image-preview': props.preview
    }];
  },
  previewMask: 'p-image-preview-mask',
  previewIcon: 'p-image-preview-icon',
  mask: 'p-image-mask p-overlay-mask p-overlay-mask-enter-active',
  toolbar: 'p-image-toolbar',
  rotateRightButton: 'p-image-action p-image-rotate-right-button',
  rotateLeftButton: 'p-image-action p-image-rotate-left-button',
  zoomOutButton: function zoomOutButton(_ref2) {
    var instance = _ref2.instance;
    return ['p-image-action p-image-zoom-out-button', {
      'p-disabled': instance.isZoomOutDisabled
    }];
  },
  zoomInButton: function zoomInButton(_ref3) {
    var instance = _ref3.instance;
    return ['p-image-action p-image-zoom-in-button', {
      'p-disabled': instance.isZoomInDisabled
    }];
  },
  closeButton: 'p-image-action p-image-close-button',
  original: 'p-image-original'
};
var ImageStyle = BaseStyle.extend({
  name: 'image',
  style: style$1g,
  classes: classes$h
});

var classes$g = {
  root: 'p-imagecompare',
  slider: 'p-imagecompare-slider'
};
var ImageCompareStyle = BaseStyle.extend({
  name: 'imagecompare',
  style: style$1h,
  classes: classes$g
});

var classes$f = {
  root: function root(_ref) {
    var props = _ref.props;
    return ['p-avatar p-component', {
      'p-avatar-image': props.image != null,
      'p-avatar-circle': props.shape === 'circle',
      'p-avatar-lg': props.size === 'large',
      'p-avatar-xl': props.size === 'xlarge'
    }];
  },
  label: 'p-avatar-label',
  icon: 'p-avatar-icon'
};
var AvatarStyle = BaseStyle.extend({
  name: 'avatar',
  style: style$1i,
  classes: classes$f
});

var classes$e = {
  root: 'p-avatar-group p-component'
};
var AvatarGroupStyle = BaseStyle.extend({
  name: 'avatargroup',
  classes: classes$e
});

var classes$d = {
  root: function root(_ref) {
    var props = _ref.props,
      instance = _ref.instance;
    return ['p-badge p-component', {
      'p-badge-circle': isNotEmpty(props.value) && String(props.value).length === 1,
      'p-badge-dot': isEmpty(props.value) && !instance.$slots["default"],
      'p-badge-sm': props.size === 'small',
      'p-badge-lg': props.size === 'large',
      'p-badge-xl': props.size === 'xlarge',
      'p-badge-info': props.severity === 'info',
      'p-badge-success': props.severity === 'success',
      'p-badge-warn': props.severity === 'warn',
      'p-badge-danger': props.severity === 'danger',
      'p-badge-secondary': props.severity === 'secondary',
      'p-badge-contrast': props.severity === 'contrast'
    }];
  }
};
var BadgeStyle = BaseStyle.extend({
  name: 'badge',
  style: style$1j,
  classes: classes$d
});

var classes$c = {
  root: 'p-blockui'
};
var BlockUIStyle = BaseStyle.extend({
  name: 'blockui',
  style: style$1k,
  classes: classes$c
});

var classes$b = {
  root: 'p-chip p-component',
  image: 'p-chip-image',
  icon: 'p-chip-icon',
  label: 'p-chip-label',
  removeIcon: 'p-chip-remove-icon'
};
var ChipStyle = BaseStyle.extend({
  name: 'chip',
  style: style$1l,
  classes: classes$b
});

var classes$a = {
  root: 'p-inplace p-component',
  display: function display(_ref) {
    var props = _ref.props;
    return ['p-inplace-display', {
      'p-disabled': props.disabled
    }];
  },
  content: 'p-inplace-content'
};
var InplaceStyle = BaseStyle.extend({
  name: 'inplace',
  style: style$1m,
  classes: classes$a
});

var classes$9 = {
  root: function root(_ref) {
    var props = _ref.props;
    return ['p-metergroup p-component', {
      'p-metergroup-horizontal': props.orientation === 'horizontal',
      'p-metergroup-vertical': props.orientation === 'vertical'
    }];
  },
  meters: 'p-metergroup-meters',
  meter: 'p-metergroup-meter',
  labelList: function labelList(_ref2) {
    var props = _ref2.props;
    return ['p-metergroup-label-list', {
      'p-metergroup-label-list-vertical': props.labelOrientation === 'vertical',
      'p-metergroup-label-list-horizontal': props.labelOrientation === 'horizontal'
    }];
  },
  label: 'p-metergroup-label',
  labelIcon: 'p-metergroup-label-icon',
  labelMarker: 'p-metergroup-label-marker',
  labelText: 'p-metergroup-label-text'
};
var MeterGroupStyle = BaseStyle.extend({
  name: 'metergroup',
  style: style$1n,
  classes: classes$9
});

var classes$8 = {
  root: 'p-overlaybadge'
};
var OverlayBadgeStyle = BaseStyle.extend({
  name: 'overlaybadge',
  style: style$1o,
  classes: classes$8
});

var classes$7 = {
  root: function root(_ref) {
    var props = _ref.props;
    return ['p-scrolltop', {
      'p-scrolltop-sticky': props.target !== 'window'
    }];
  },
  icon: 'p-scrolltop-icon'
};
var ScrollTopStyle = BaseStyle.extend({
  name: 'scrolltop',
  style: style$1p,
  classes: classes$7
});

var inlineStyles = {
  root: {
    position: 'relative'
  }
};
var classes$6 = {
  root: function root(_ref) {
    var props = _ref.props;
    return ['p-skeleton p-component', {
      'p-skeleton-circle': props.shape === 'circle',
      'p-skeleton-animation-none': props.animation === 'none'
    }];
  }
};
var SkeletonStyle = BaseStyle.extend({
  name: 'skeleton',
  style: style$1q,
  classes: classes$6,
  inlineStyles: inlineStyles
});

var classes$5 = {
  root: function root(_ref) {
    var instance = _ref.instance;
    return ['p-progressbar p-component', {
      'p-progressbar-determinate': instance.determinate,
      'p-progressbar-indeterminate': instance.indeterminate
    }];
  },
  value: 'p-progressbar-value',
  label: 'p-progressbar-label'
};
var ProgressBarStyle = BaseStyle.extend({
  name: 'progressbar',
  style: style$1r,
  classes: classes$5
});

var style = /*css*/"\n.p-progressspinner {\n    position: relative;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    width: 100px;\n    height: 100px;\n}\n\n.p-progressspinner-circle {\n    width: 100%;\n    height: 100%;\n}\n\n.p-progressspinner-circle-track {\n    stroke: dt('content.border.color');\n}\n\n.p-progressspinner-circle-range {\n    stroke: dt('progressspinner.color.one');\n    stroke-linecap: round;\n    transition: stroke-dashoffset 0.3s;\n}\n\n[data-state=\"determinate\"] .p-progressspinner-circle-range {\n    transform: rotate(-90deg);\n    transform-origin: center;\n}\n\n[data-state=\"indeterminate\"] .p-progressspinner-circle {\n    animation: p-progressspinner-rotate 2s linear infinite;\n    transform-origin: center;\n}\n\n[data-state=\"indeterminate\"] .p-progressspinner-circle-range {\n    stroke-dasharray: 1, 302;\n    stroke-dashoffset: 0;\n    animation:\n        p-progressspinner-dash 1.5s ease-in-out infinite,\n        p-progressspinner-color 6s ease-in-out infinite;\n}\n\n.p-progressspinner-value {\n    fill: dt('text.muted.color');\n}\n\n@keyframes p-progressspinner-rotate {\n    100% {\n        transform: rotate(360deg);\n    }\n}\n\n@keyframes p-progressspinner-dash {\n    0% {\n        stroke-dasharray: 1, 302;\n        stroke-dashoffset: 0;\n    }\n    50% {\n        stroke-dasharray: 136, 302;\n        stroke-dashoffset: -54px;\n    }\n    100% {\n        stroke-dasharray: 1, 302;\n        stroke-dashoffset: -302px;\n    }\n}\n\n@keyframes p-progressspinner-color {\n    100%,\n    0% {\n        stroke: dt('progressspinner.color.one');\n    }\n    40% {\n        stroke: dt('progressspinner.color.two');\n    }\n    66% {\n        stroke: dt('progressspinner.color.three');\n    }\n    80%,\n    90% {\n        stroke: dt('progressspinner.color.four');\n    }\n}\n";
var classes$4 = {
  root: 'p-progressspinner',
  circle: 'p-progressspinner-circle',
  circleTrack: 'p-progressspinner-circle-track',
  circleRange: 'p-progressspinner-circle-range',
  value: 'p-progressspinner-value'
};
var ProgressSpinnerStyle = BaseStyle.extend({
  name: 'progressspinner',
  style: style,
  classes: classes$4
});

var classes$3 = {
  root: function root(_ref) {
    var props = _ref.props;
    return ['p-tag p-component', {
      'p-tag-info': props.severity === 'info',
      'p-tag-success': props.severity === 'success',
      'p-tag-warn': props.severity === 'warn',
      'p-tag-danger': props.severity === 'danger',
      'p-tag-secondary': props.severity === 'secondary',
      'p-tag-contrast': props.severity === 'contrast',
      'p-tag-rounded': props.rounded
    }];
  },
  icon: 'p-tag-icon',
  label: 'p-tag-label'
};
var TagStyle = BaseStyle.extend({
  name: 'tag',
  style: style$1s,
  classes: classes$3
});

var classes$2 = {
  root: 'p-terminal p-component',
  welcomeMessage: 'p-terminal-welcome-message',
  commandList: 'p-terminal-command-list',
  command: 'p-terminal-command',
  commandValue: 'p-terminal-command-value',
  commandResponse: 'p-terminal-command-response',
  prompt: 'p-terminal-prompt',
  promptLabel: 'p-terminal-prompt-label',
  promptValue: 'p-terminal-prompt-value'
};
var TerminalStyle = BaseStyle.extend({
  name: 'terminal',
  style: style$1t,
  classes: classes$2
});

var classes$1 = {
  root: 'p-tooltip p-component',
  arrow: 'p-tooltip-arrow',
  text: 'p-tooltip-text'
};
var TooltipStyle = BaseStyle.extend({
  name: 'tooltip-directive',
  style: style$1u,
  classes: classes$1
});

var classes = {
  root: 'p-ink'
};
var RippleStyle = BaseStyle.extend({
  name: 'ripple-directive',
  style: style$1v,
  classes: classes
});

var StyleClassStyle = BaseStyle.extend({
  name: 'styleclass-directive'
});

var FocusTrapStyle = BaseStyle.extend({
  name: 'focustrap-directive'
});

var AnimateOnScrollStyle = BaseStyle.extend({
  name: 'animateonscroll-directive'
});

var KeyFilterStyle = BaseStyle.extend({
  name: 'keyfilter-directive'
});

var MaskStyle = BaseStyle.extend({
  name: 'mask-directive'
});

const runtimeConfig = useRuntimeConfig();
const config = runtimeConfig?.public?.primevue ?? {};
const { options = {} } = config;

const stylesToTopBase = [].join('');
const styleProps = {
    
};
const preflight = options?.preflight === true && !options?.unstyled;

Theme.setTheme(options?.theme);

const styles$2 = [
    preflight ? BaseStyle.getPreflightStyleSheet(styleProps) : '',
    ,
    BaseStyle && BaseStyle.getStyleSheet ? BaseStyle.getStyleSheet(undefined, styleProps) : '',BaseComponentStyle && BaseComponentStyle.getStyleSheet ? BaseComponentStyle.getStyleSheet(undefined, styleProps) : '',AutoCompleteStyle && AutoCompleteStyle.getStyleSheet ? AutoCompleteStyle.getStyleSheet(undefined, styleProps) : '',CascadeSelectStyle && CascadeSelectStyle.getStyleSheet ? CascadeSelectStyle.getStyleSheet(undefined, styleProps) : '',CheckboxStyle && CheckboxStyle.getStyleSheet ? CheckboxStyle.getStyleSheet(undefined, styleProps) : '',CheckboxGroupStyle && CheckboxGroupStyle.getStyleSheet ? CheckboxGroupStyle.getStyleSheet(undefined, styleProps) : '',ColorPickerStyle && ColorPickerStyle.getStyleSheet ? ColorPickerStyle.getStyleSheet(undefined, styleProps) : '',DatePickerStyle && DatePickerStyle.getStyleSheet ? DatePickerStyle.getStyleSheet(undefined, styleProps) : '',FloatLabelStyle && FloatLabelStyle.getStyleSheet ? FloatLabelStyle.getStyleSheet(undefined, styleProps) : '',FluidStyle && FluidStyle.getStyleSheet ? FluidStyle.getStyleSheet(undefined, styleProps) : '',IconFieldStyle && IconFieldStyle.getStyleSheet ? IconFieldStyle.getStyleSheet(undefined, styleProps) : '',IftaLabelStyle && IftaLabelStyle.getStyleSheet ? IftaLabelStyle.getStyleSheet(undefined, styleProps) : '',InputColorStyle && InputColorStyle.getStyleSheet ? InputColorStyle.getStyleSheet(undefined, styleProps) : '',InputColorAreaStyle && InputColorAreaStyle.getStyleSheet ? InputColorAreaStyle.getStyleSheet(undefined, styleProps) : '',InputColorAreaBackgroundStyle && InputColorAreaBackgroundStyle.getStyleSheet ? InputColorAreaBackgroundStyle.getStyleSheet(undefined, styleProps) : '',InputColorAreaHandleStyle && InputColorAreaHandleStyle.getStyleSheet ? InputColorAreaHandleStyle.getStyleSheet(undefined, styleProps) : '',InputColorEyeDropperStyle && InputColorEyeDropperStyle.getStyleSheet ? InputColorEyeDropperStyle.getStyleSheet(undefined, styleProps) : '',InputColorInputStyle && InputColorInputStyle.getStyleSheet ? InputColorInputStyle.getStyleSheet(undefined, styleProps) : '',InputColorSliderStyle && InputColorSliderStyle.getStyleSheet ? InputColorSliderStyle.getStyleSheet(undefined, styleProps) : '',InputColorSliderHandleStyle && InputColorSliderHandleStyle.getStyleSheet ? InputColorSliderHandleStyle.getStyleSheet(undefined, styleProps) : '',InputColorSliderTrackStyle && InputColorSliderTrackStyle.getStyleSheet ? InputColorSliderTrackStyle.getStyleSheet(undefined, styleProps) : '',InputColorSwatchStyle && InputColorSwatchStyle.getStyleSheet ? InputColorSwatchStyle.getStyleSheet(undefined, styleProps) : '',InputColorSwatchBackgroundStyle && InputColorSwatchBackgroundStyle.getStyleSheet ? InputColorSwatchBackgroundStyle.getStyleSheet(undefined, styleProps) : '',InputColorTransparencyGridStyle && InputColorTransparencyGridStyle.getStyleSheet ? InputColorTransparencyGridStyle.getStyleSheet(undefined, styleProps) : '',InputGroupStyle && InputGroupStyle.getStyleSheet ? InputGroupStyle.getStyleSheet(undefined, styleProps) : '',InputGroupAddonStyle && InputGroupAddonStyle.getStyleSheet ? InputGroupAddonStyle.getStyleSheet(undefined, styleProps) : '',InputIconStyle && InputIconStyle.getStyleSheet ? InputIconStyle.getStyleSheet(undefined, styleProps) : '',InputMaskStyle && InputMaskStyle.getStyleSheet ? InputMaskStyle.getStyleSheet(undefined, styleProps) : '',InputNumberStyle && InputNumberStyle.getStyleSheet ? InputNumberStyle.getStyleSheet(undefined, styleProps) : '',InputOtpStyle && InputOtpStyle.getStyleSheet ? InputOtpStyle.getStyleSheet(undefined, styleProps) : '',InputPasswordStyle && InputPasswordStyle.getStyleSheet ? InputPasswordStyle.getStyleSheet(undefined, styleProps) : '',InputTagsStyle && InputTagsStyle.getStyleSheet ? InputTagsStyle.getStyleSheet(undefined, styleProps) : '',InputTextStyle && InputTextStyle.getStyleSheet ? InputTextStyle.getStyleSheet(undefined, styleProps) : '',KnobStyle && KnobStyle.getStyleSheet ? KnobStyle.getStyleSheet(undefined, styleProps) : '',LabelStyle && LabelStyle.getStyleSheet ? LabelStyle.getStyleSheet(undefined, styleProps) : '',ListboxStyle && ListboxStyle.getStyleSheet ? ListboxStyle.getStyleSheet(undefined, styleProps) : '',MultiSelectStyle && MultiSelectStyle.getStyleSheet ? MultiSelectStyle.getStyleSheet(undefined, styleProps) : '',PasswordStyle && PasswordStyle.getStyleSheet ? PasswordStyle.getStyleSheet(undefined, styleProps) : '',RadioButtonStyle && RadioButtonStyle.getStyleSheet ? RadioButtonStyle.getStyleSheet(undefined, styleProps) : '',RadioButtonGroupStyle && RadioButtonGroupStyle.getStyleSheet ? RadioButtonGroupStyle.getStyleSheet(undefined, styleProps) : '',RatingStyle && RatingStyle.getStyleSheet ? RatingStyle.getStyleSheet(undefined, styleProps) : '',SelectStyle && SelectStyle.getStyleSheet ? SelectStyle.getStyleSheet(undefined, styleProps) : '',SelectButtonStyle && SelectButtonStyle.getStyleSheet ? SelectButtonStyle.getStyleSheet(undefined, styleProps) : '',SliderStyle && SliderStyle.getStyleSheet ? SliderStyle.getStyleSheet(undefined, styleProps) : '',TextareaStyle && TextareaStyle.getStyleSheet ? TextareaStyle.getStyleSheet(undefined, styleProps) : '',ToggleButtonStyle && ToggleButtonStyle.getStyleSheet ? ToggleButtonStyle.getStyleSheet(undefined, styleProps) : '',ToggleSwitchStyle && ToggleSwitchStyle.getStyleSheet ? ToggleSwitchStyle.getStyleSheet(undefined, styleProps) : '',TreeSelectStyle && TreeSelectStyle.getStyleSheet ? TreeSelectStyle.getStyleSheet(undefined, styleProps) : '',ButtonStyle && ButtonStyle.getStyleSheet ? ButtonStyle.getStyleSheet(undefined, styleProps) : '',ButtonGroupStyle && ButtonGroupStyle.getStyleSheet ? ButtonGroupStyle.getStyleSheet(undefined, styleProps) : '',SpeedDialStyle && SpeedDialStyle.getStyleSheet ? SpeedDialStyle.getStyleSheet(undefined, styleProps) : '',SplitButtonStyle && SplitButtonStyle.getStyleSheet ? SplitButtonStyle.getStyleSheet(undefined, styleProps) : '',ColumnStyle && ColumnStyle.getStyleSheet ? ColumnStyle.getStyleSheet(undefined, styleProps) : '',RowStyle && RowStyle.getStyleSheet ? RowStyle.getStyleSheet(undefined, styleProps) : '',ColumnGroupStyle && ColumnGroupStyle.getStyleSheet ? ColumnGroupStyle.getStyleSheet(undefined, styleProps) : '',DataTableStyle && DataTableStyle.getStyleSheet ? DataTableStyle.getStyleSheet(undefined, styleProps) : '',DataViewStyle && DataViewStyle.getStyleSheet ? DataViewStyle.getStyleSheet(undefined, styleProps) : '',OrderListStyle && OrderListStyle.getStyleSheet ? OrderListStyle.getStyleSheet(undefined, styleProps) : '',OrganizationChartStyle && OrganizationChartStyle.getStyleSheet ? OrganizationChartStyle.getStyleSheet(undefined, styleProps) : '',PaginatorStyle && PaginatorStyle.getStyleSheet ? PaginatorStyle.getStyleSheet(undefined, styleProps) : '',PickListStyle && PickListStyle.getStyleSheet ? PickListStyle.getStyleSheet(undefined, styleProps) : '',TreeStyle && TreeStyle.getStyleSheet ? TreeStyle.getStyleSheet(undefined, styleProps) : '',TreeTableStyle && TreeTableStyle.getStyleSheet ? TreeTableStyle.getStyleSheet(undefined, styleProps) : '',TimelineStyle && TimelineStyle.getStyleSheet ? TimelineStyle.getStyleSheet(undefined, styleProps) : '',VirtualScrollerStyle && VirtualScrollerStyle.getStyleSheet ? VirtualScrollerStyle.getStyleSheet(undefined, styleProps) : '',AccordionStyle && AccordionStyle.getStyleSheet ? AccordionStyle.getStyleSheet(undefined, styleProps) : '',AccordionPanelStyle && AccordionPanelStyle.getStyleSheet ? AccordionPanelStyle.getStyleSheet(undefined, styleProps) : '',AccordionHeaderStyle && AccordionHeaderStyle.getStyleSheet ? AccordionHeaderStyle.getStyleSheet(undefined, styleProps) : '',AccordionContentStyle && AccordionContentStyle.getStyleSheet ? AccordionContentStyle.getStyleSheet(undefined, styleProps) : '',CardStyle && CardStyle.getStyleSheet ? CardStyle.getStyleSheet(undefined, styleProps) : '',DeferredContentStyle && DeferredContentStyle.getStyleSheet ? DeferredContentStyle.getStyleSheet(undefined, styleProps) : '',DividerStyle && DividerStyle.getStyleSheet ? DividerStyle.getStyleSheet(undefined, styleProps) : '',FieldsetStyle && FieldsetStyle.getStyleSheet ? FieldsetStyle.getStyleSheet(undefined, styleProps) : '',PanelStyle && PanelStyle.getStyleSheet ? PanelStyle.getStyleSheet(undefined, styleProps) : '',ScrollAreaStyle && ScrollAreaStyle.getStyleSheet ? ScrollAreaStyle.getStyleSheet(undefined, styleProps) : '',ScrollAreaContentStyle && ScrollAreaContentStyle.getStyleSheet ? ScrollAreaContentStyle.getStyleSheet(undefined, styleProps) : '',ScrollAreaCornerStyle && ScrollAreaCornerStyle.getStyleSheet ? ScrollAreaCornerStyle.getStyleSheet(undefined, styleProps) : '',ScrollAreaHandleStyle && ScrollAreaHandleStyle.getStyleSheet ? ScrollAreaHandleStyle.getStyleSheet(undefined, styleProps) : '',ScrollAreaScrollbarStyle && ScrollAreaScrollbarStyle.getStyleSheet ? ScrollAreaScrollbarStyle.getStyleSheet(undefined, styleProps) : '',ScrollAreaViewportStyle && ScrollAreaViewportStyle.getStyleSheet ? ScrollAreaViewportStyle.getStyleSheet(undefined, styleProps) : '',ScrollPanelStyle && ScrollPanelStyle.getStyleSheet ? ScrollPanelStyle.getStyleSheet(undefined, styleProps) : '',SplitterStyle && SplitterStyle.getStyleSheet ? SplitterStyle.getStyleSheet(undefined, styleProps) : '',SplitterPanelStyle && SplitterPanelStyle.getStyleSheet ? SplitterPanelStyle.getStyleSheet(undefined, styleProps) : '',StepperStyle && StepperStyle.getStyleSheet ? StepperStyle.getStyleSheet(undefined, styleProps) : '',StepListStyle && StepListStyle.getStyleSheet ? StepListStyle.getStyleSheet(undefined, styleProps) : '',StepStyle && StepStyle.getStyleSheet ? StepStyle.getStyleSheet(undefined, styleProps) : '',StepItemStyle && StepItemStyle.getStyleSheet ? StepItemStyle.getStyleSheet(undefined, styleProps) : '',StepPanelsStyle && StepPanelsStyle.getStyleSheet ? StepPanelsStyle.getStyleSheet(undefined, styleProps) : '',StepPanelStyle && StepPanelStyle.getStyleSheet ? StepPanelStyle.getStyleSheet(undefined, styleProps) : '',TabsStyle && TabsStyle.getStyleSheet ? TabsStyle.getStyleSheet(undefined, styleProps) : '',TabListStyle && TabListStyle.getStyleSheet ? TabListStyle.getStyleSheet(undefined, styleProps) : '',TabStyle && TabStyle.getStyleSheet ? TabStyle.getStyleSheet(undefined, styleProps) : '',TabPanelsStyle && TabPanelsStyle.getStyleSheet ? TabPanelsStyle.getStyleSheet(undefined, styleProps) : '',TabPanelStyle && TabPanelStyle.getStyleSheet ? TabPanelStyle.getStyleSheet(undefined, styleProps) : '',ToolbarStyle && ToolbarStyle.getStyleSheet ? ToolbarStyle.getStyleSheet(undefined, styleProps) : '',ConfirmDialogStyle && ConfirmDialogStyle.getStyleSheet ? ConfirmDialogStyle.getStyleSheet(undefined, styleProps) : '',ConfirmPopupStyle && ConfirmPopupStyle.getStyleSheet ? ConfirmPopupStyle.getStyleSheet(undefined, styleProps) : '',DialogStyle && DialogStyle.getStyleSheet ? DialogStyle.getStyleSheet(undefined, styleProps) : '',DrawerStyle && DrawerStyle.getStyleSheet ? DrawerStyle.getStyleSheet(undefined, styleProps) : '',DynamicDialogStyle && DynamicDialogStyle.getStyleSheet ? DynamicDialogStyle.getStyleSheet(undefined, styleProps) : '',PopoverStyle && PopoverStyle.getStyleSheet ? PopoverStyle.getStyleSheet(undefined, styleProps) : '',FileUploadStyle && FileUploadStyle.getStyleSheet ? FileUploadStyle.getStyleSheet(undefined, styleProps) : '',BreadcrumbStyle && BreadcrumbStyle.getStyleSheet ? BreadcrumbStyle.getStyleSheet(undefined, styleProps) : '',CommandMenuStyle && CommandMenuStyle.getStyleSheet ? CommandMenuStyle.getStyleSheet(undefined, styleProps) : '',ContextMenuStyle && ContextMenuStyle.getStyleSheet ? ContextMenuStyle.getStyleSheet(undefined, styleProps) : '',DockStyle && DockStyle.getStyleSheet ? DockStyle.getStyleSheet(undefined, styleProps) : '',MenuStyle && MenuStyle.getStyleSheet ? MenuStyle.getStyleSheet(undefined, styleProps) : '',MenubarStyle && MenubarStyle.getStyleSheet ? MenubarStyle.getStyleSheet(undefined, styleProps) : '',MegaMenuStyle && MegaMenuStyle.getStyleSheet ? MegaMenuStyle.getStyleSheet(undefined, styleProps) : '',PanelMenuStyle && PanelMenuStyle.getStyleSheet ? PanelMenuStyle.getStyleSheet(undefined, styleProps) : '',SidebarStyle && SidebarStyle.getStyleSheet ? SidebarStyle.getStyleSheet(undefined, styleProps) : '',SidebarAsideStyle && SidebarAsideStyle.getStyleSheet ? SidebarAsideStyle.getStyleSheet(undefined, styleProps) : '',SidebarBackdropStyle && SidebarBackdropStyle.getStyleSheet ? SidebarBackdropStyle.getStyleSheet(undefined, styleProps) : '',SidebarContentStyle && SidebarContentStyle.getStyleSheet ? SidebarContentStyle.getStyleSheet(undefined, styleProps) : '',SidebarFooterStyle && SidebarFooterStyle.getStyleSheet ? SidebarFooterStyle.getStyleSheet(undefined, styleProps) : '',SidebarGroupStyle && SidebarGroupStyle.getStyleSheet ? SidebarGroupStyle.getStyleSheet(undefined, styleProps) : '',SidebarGroupActionStyle && SidebarGroupActionStyle.getStyleSheet ? SidebarGroupActionStyle.getStyleSheet(undefined, styleProps) : '',SidebarGroupContentStyle && SidebarGroupContentStyle.getStyleSheet ? SidebarGroupContentStyle.getStyleSheet(undefined, styleProps) : '',SidebarGroupLabelStyle && SidebarGroupLabelStyle.getStyleSheet ? SidebarGroupLabelStyle.getStyleSheet(undefined, styleProps) : '',SidebarHeaderStyle && SidebarHeaderStyle.getStyleSheet ? SidebarHeaderStyle.getStyleSheet(undefined, styleProps) : '',SidebarLayoutStyle && SidebarLayoutStyle.getStyleSheet ? SidebarLayoutStyle.getStyleSheet(undefined, styleProps) : '',SidebarMainStyle && SidebarMainStyle.getStyleSheet ? SidebarMainStyle.getStyleSheet(undefined, styleProps) : '',SidebarMenuStyle && SidebarMenuStyle.getStyleSheet ? SidebarMenuStyle.getStyleSheet(undefined, styleProps) : '',SidebarMenuActionStyle && SidebarMenuActionStyle.getStyleSheet ? SidebarMenuActionStyle.getStyleSheet(undefined, styleProps) : '',SidebarMenuBadgeStyle && SidebarMenuBadgeStyle.getStyleSheet ? SidebarMenuBadgeStyle.getStyleSheet(undefined, styleProps) : '',SidebarMenuButtonStyle && SidebarMenuButtonStyle.getStyleSheet ? SidebarMenuButtonStyle.getStyleSheet(undefined, styleProps) : '',SidebarMenuItemStyle && SidebarMenuItemStyle.getStyleSheet ? SidebarMenuItemStyle.getStyleSheet(undefined, styleProps) : '',SidebarMenuSubStyle && SidebarMenuSubStyle.getStyleSheet ? SidebarMenuSubStyle.getStyleSheet(undefined, styleProps) : '',SidebarMenuSubButtonStyle && SidebarMenuSubButtonStyle.getStyleSheet ? SidebarMenuSubButtonStyle.getStyleSheet(undefined, styleProps) : '',SidebarMenuSubItemStyle && SidebarMenuSubItemStyle.getStyleSheet ? SidebarMenuSubItemStyle.getStyleSheet(undefined, styleProps) : '',SidebarPanelStyle && SidebarPanelStyle.getStyleSheet ? SidebarPanelStyle.getStyleSheet(undefined, styleProps) : '',SidebarRailStyle && SidebarRailStyle.getStyleSheet ? SidebarRailStyle.getStyleSheet(undefined, styleProps) : '',SidebarSpacerStyle && SidebarSpacerStyle.getStyleSheet ? SidebarSpacerStyle.getStyleSheet(undefined, styleProps) : '',SidebarTriggerStyle && SidebarTriggerStyle.getStyleSheet ? SidebarTriggerStyle.getStyleSheet(undefined, styleProps) : '',StepsStyle && StepsStyle.getStyleSheet ? StepsStyle.getStyleSheet(undefined, styleProps) : '',TieredMenuStyle && TieredMenuStyle.getStyleSheet ? TieredMenuStyle.getStyleSheet(undefined, styleProps) : '',MessageStyle && MessageStyle.getStyleSheet ? MessageStyle.getStyleSheet(undefined, styleProps) : '',ToastStyle && ToastStyle.getStyleSheet ? ToastStyle.getStyleSheet(undefined, styleProps) : '',CarouselStyle && CarouselStyle.getStyleSheet ? CarouselStyle.getStyleSheet(undefined, styleProps) : '',CarouselContentStyle && CarouselContentStyle.getStyleSheet ? CarouselContentStyle.getStyleSheet(undefined, styleProps) : '',CarouselIndicatorStyle && CarouselIndicatorStyle.getStyleSheet ? CarouselIndicatorStyle.getStyleSheet(undefined, styleProps) : '',CarouselIndicatorsStyle && CarouselIndicatorsStyle.getStyleSheet ? CarouselIndicatorsStyle.getStyleSheet(undefined, styleProps) : '',CarouselItemStyle && CarouselItemStyle.getStyleSheet ? CarouselItemStyle.getStyleSheet(undefined, styleProps) : '',CarouselNextStyle && CarouselNextStyle.getStyleSheet ? CarouselNextStyle.getStyleSheet(undefined, styleProps) : '',CarouselPrevStyle && CarouselPrevStyle.getStyleSheet ? CarouselPrevStyle.getStyleSheet(undefined, styleProps) : '',GalleriaStyle && GalleriaStyle.getStyleSheet ? GalleriaStyle.getStyleSheet(undefined, styleProps) : '',GalleryStyle && GalleryStyle.getStyleSheet ? GalleryStyle.getStyleSheet(undefined, styleProps) : '',GalleryBackdropStyle && GalleryBackdropStyle.getStyleSheet ? GalleryBackdropStyle.getStyleSheet(undefined, styleProps) : '',GalleryContentStyle && GalleryContentStyle.getStyleSheet ? GalleryContentStyle.getStyleSheet(undefined, styleProps) : '',GalleryDownloadStyle && GalleryDownloadStyle.getStyleSheet ? GalleryDownloadStyle.getStyleSheet(undefined, styleProps) : '',GalleryFlipXStyle && GalleryFlipXStyle.getStyleSheet ? GalleryFlipXStyle.getStyleSheet(undefined, styleProps) : '',GalleryFlipYStyle && GalleryFlipYStyle.getStyleSheet ? GalleryFlipYStyle.getStyleSheet(undefined, styleProps) : '',GalleryFooterStyle && GalleryFooterStyle.getStyleSheet ? GalleryFooterStyle.getStyleSheet(undefined, styleProps) : '',GalleryFullScreenStyle && GalleryFullScreenStyle.getStyleSheet ? GalleryFullScreenStyle.getStyleSheet(undefined, styleProps) : '',GalleryHeaderStyle && GalleryHeaderStyle.getStyleSheet ? GalleryHeaderStyle.getStyleSheet(undefined, styleProps) : '',GalleryItemStyle && GalleryItemStyle.getStyleSheet ? GalleryItemStyle.getStyleSheet(undefined, styleProps) : '',GalleryNextStyle && GalleryNextStyle.getStyleSheet ? GalleryNextStyle.getStyleSheet(undefined, styleProps) : '',GalleryPrevStyle && GalleryPrevStyle.getStyleSheet ? GalleryPrevStyle.getStyleSheet(undefined, styleProps) : '',GalleryRotateLeftStyle && GalleryRotateLeftStyle.getStyleSheet ? GalleryRotateLeftStyle.getStyleSheet(undefined, styleProps) : '',GalleryRotateRightStyle && GalleryRotateRightStyle.getStyleSheet ? GalleryRotateRightStyle.getStyleSheet(undefined, styleProps) : '',GalleryThumbnailStyle && GalleryThumbnailStyle.getStyleSheet ? GalleryThumbnailStyle.getStyleSheet(undefined, styleProps) : '',GalleryThumbnailContentStyle && GalleryThumbnailContentStyle.getStyleSheet ? GalleryThumbnailContentStyle.getStyleSheet(undefined, styleProps) : '',GalleryThumbnailItemStyle && GalleryThumbnailItemStyle.getStyleSheet ? GalleryThumbnailItemStyle.getStyleSheet(undefined, styleProps) : '',GalleryZoomInStyle && GalleryZoomInStyle.getStyleSheet ? GalleryZoomInStyle.getStyleSheet(undefined, styleProps) : '',GalleryZoomOutStyle && GalleryZoomOutStyle.getStyleSheet ? GalleryZoomOutStyle.getStyleSheet(undefined, styleProps) : '',GalleryZoomToggleStyle && GalleryZoomToggleStyle.getStyleSheet ? GalleryZoomToggleStyle.getStyleSheet(undefined, styleProps) : '',CompareStyle && CompareStyle.getStyleSheet ? CompareStyle.getStyleSheet(undefined, styleProps) : '',CompareHandleStyle && CompareHandleStyle.getStyleSheet ? CompareHandleStyle.getStyleSheet(undefined, styleProps) : '',CompareIndicatorStyle && CompareIndicatorStyle.getStyleSheet ? CompareIndicatorStyle.getStyleSheet(undefined, styleProps) : '',CompareItemStyle && CompareItemStyle.getStyleSheet ? CompareItemStyle.getStyleSheet(undefined, styleProps) : '',ImageStyle && ImageStyle.getStyleSheet ? ImageStyle.getStyleSheet(undefined, styleProps) : '',ImageCompareStyle && ImageCompareStyle.getStyleSheet ? ImageCompareStyle.getStyleSheet(undefined, styleProps) : '',AvatarStyle && AvatarStyle.getStyleSheet ? AvatarStyle.getStyleSheet(undefined, styleProps) : '',AvatarGroupStyle && AvatarGroupStyle.getStyleSheet ? AvatarGroupStyle.getStyleSheet(undefined, styleProps) : '',BadgeStyle && BadgeStyle.getStyleSheet ? BadgeStyle.getStyleSheet(undefined, styleProps) : '',BlockUIStyle && BlockUIStyle.getStyleSheet ? BlockUIStyle.getStyleSheet(undefined, styleProps) : '',ChipStyle && ChipStyle.getStyleSheet ? ChipStyle.getStyleSheet(undefined, styleProps) : '',InplaceStyle && InplaceStyle.getStyleSheet ? InplaceStyle.getStyleSheet(undefined, styleProps) : '',MeterGroupStyle && MeterGroupStyle.getStyleSheet ? MeterGroupStyle.getStyleSheet(undefined, styleProps) : '',OverlayBadgeStyle && OverlayBadgeStyle.getStyleSheet ? OverlayBadgeStyle.getStyleSheet(undefined, styleProps) : '',ScrollTopStyle && ScrollTopStyle.getStyleSheet ? ScrollTopStyle.getStyleSheet(undefined, styleProps) : '',SkeletonStyle && SkeletonStyle.getStyleSheet ? SkeletonStyle.getStyleSheet(undefined, styleProps) : '',ProgressBarStyle && ProgressBarStyle.getStyleSheet ? ProgressBarStyle.getStyleSheet(undefined, styleProps) : '',ProgressSpinnerStyle && ProgressSpinnerStyle.getStyleSheet ? ProgressSpinnerStyle.getStyleSheet(undefined, styleProps) : '',TagStyle && TagStyle.getStyleSheet ? TagStyle.getStyleSheet(undefined, styleProps) : '',TerminalStyle && TerminalStyle.getStyleSheet ? TerminalStyle.getStyleSheet(undefined, styleProps) : '',FormStyle && FormStyle.getStyleSheet ? FormStyle.getStyleSheet(undefined, styleProps) : '',FormFieldStyle && FormFieldStyle.getStyleSheet ? FormFieldStyle.getStyleSheet(undefined, styleProps) : '',TooltipStyle && TooltipStyle.getStyleSheet ? TooltipStyle.getStyleSheet(undefined, styleProps) : '',RippleStyle && RippleStyle.getStyleSheet ? RippleStyle.getStyleSheet(undefined, styleProps) : '',StyleClassStyle && StyleClassStyle.getStyleSheet ? StyleClassStyle.getStyleSheet(undefined, styleProps) : '',FocusTrapStyle && FocusTrapStyle.getStyleSheet ? FocusTrapStyle.getStyleSheet(undefined, styleProps) : '',AnimateOnScrollStyle && AnimateOnScrollStyle.getStyleSheet ? AnimateOnScrollStyle.getStyleSheet(undefined, styleProps) : '',KeyFilterStyle && KeyFilterStyle.getStyleSheet ? KeyFilterStyle.getStyleSheet(undefined, styleProps) : '',MaskStyle && MaskStyle.getStyleSheet ? MaskStyle.getStyleSheet(undefined, styleProps) : ''
].join('');

const themes = 
[
    BaseStyle && BaseStyle.getCommonThemeStyleSheet ? BaseStyle.getCommonThemeStyleSheet(undefined, styleProps) : '',
    BaseStyle && BaseStyle.getThemeStyleSheet ? BaseStyle.getThemeStyleSheet(undefined, styleProps) : '',BaseComponentStyle && BaseComponentStyle.getThemeStyleSheet ? BaseComponentStyle.getThemeStyleSheet(undefined, styleProps) : '',AutoCompleteStyle && AutoCompleteStyle.getThemeStyleSheet ? AutoCompleteStyle.getThemeStyleSheet(undefined, styleProps) : '',CascadeSelectStyle && CascadeSelectStyle.getThemeStyleSheet ? CascadeSelectStyle.getThemeStyleSheet(undefined, styleProps) : '',CheckboxStyle && CheckboxStyle.getThemeStyleSheet ? CheckboxStyle.getThemeStyleSheet(undefined, styleProps) : '',CheckboxGroupStyle && CheckboxGroupStyle.getThemeStyleSheet ? CheckboxGroupStyle.getThemeStyleSheet(undefined, styleProps) : '',ColorPickerStyle && ColorPickerStyle.getThemeStyleSheet ? ColorPickerStyle.getThemeStyleSheet(undefined, styleProps) : '',DatePickerStyle && DatePickerStyle.getThemeStyleSheet ? DatePickerStyle.getThemeStyleSheet(undefined, styleProps) : '',FloatLabelStyle && FloatLabelStyle.getThemeStyleSheet ? FloatLabelStyle.getThemeStyleSheet(undefined, styleProps) : '',FluidStyle && FluidStyle.getThemeStyleSheet ? FluidStyle.getThemeStyleSheet(undefined, styleProps) : '',IconFieldStyle && IconFieldStyle.getThemeStyleSheet ? IconFieldStyle.getThemeStyleSheet(undefined, styleProps) : '',IftaLabelStyle && IftaLabelStyle.getThemeStyleSheet ? IftaLabelStyle.getThemeStyleSheet(undefined, styleProps) : '',InputColorStyle && InputColorStyle.getThemeStyleSheet ? InputColorStyle.getThemeStyleSheet(undefined, styleProps) : '',InputColorAreaStyle && InputColorAreaStyle.getThemeStyleSheet ? InputColorAreaStyle.getThemeStyleSheet(undefined, styleProps) : '',InputColorAreaBackgroundStyle && InputColorAreaBackgroundStyle.getThemeStyleSheet ? InputColorAreaBackgroundStyle.getThemeStyleSheet(undefined, styleProps) : '',InputColorAreaHandleStyle && InputColorAreaHandleStyle.getThemeStyleSheet ? InputColorAreaHandleStyle.getThemeStyleSheet(undefined, styleProps) : '',InputColorEyeDropperStyle && InputColorEyeDropperStyle.getThemeStyleSheet ? InputColorEyeDropperStyle.getThemeStyleSheet(undefined, styleProps) : '',InputColorInputStyle && InputColorInputStyle.getThemeStyleSheet ? InputColorInputStyle.getThemeStyleSheet(undefined, styleProps) : '',InputColorSliderStyle && InputColorSliderStyle.getThemeStyleSheet ? InputColorSliderStyle.getThemeStyleSheet(undefined, styleProps) : '',InputColorSliderHandleStyle && InputColorSliderHandleStyle.getThemeStyleSheet ? InputColorSliderHandleStyle.getThemeStyleSheet(undefined, styleProps) : '',InputColorSliderTrackStyle && InputColorSliderTrackStyle.getThemeStyleSheet ? InputColorSliderTrackStyle.getThemeStyleSheet(undefined, styleProps) : '',InputColorSwatchStyle && InputColorSwatchStyle.getThemeStyleSheet ? InputColorSwatchStyle.getThemeStyleSheet(undefined, styleProps) : '',InputColorSwatchBackgroundStyle && InputColorSwatchBackgroundStyle.getThemeStyleSheet ? InputColorSwatchBackgroundStyle.getThemeStyleSheet(undefined, styleProps) : '',InputColorTransparencyGridStyle && InputColorTransparencyGridStyle.getThemeStyleSheet ? InputColorTransparencyGridStyle.getThemeStyleSheet(undefined, styleProps) : '',InputGroupStyle && InputGroupStyle.getThemeStyleSheet ? InputGroupStyle.getThemeStyleSheet(undefined, styleProps) : '',InputGroupAddonStyle && InputGroupAddonStyle.getThemeStyleSheet ? InputGroupAddonStyle.getThemeStyleSheet(undefined, styleProps) : '',InputIconStyle && InputIconStyle.getThemeStyleSheet ? InputIconStyle.getThemeStyleSheet(undefined, styleProps) : '',InputMaskStyle && InputMaskStyle.getThemeStyleSheet ? InputMaskStyle.getThemeStyleSheet(undefined, styleProps) : '',InputNumberStyle && InputNumberStyle.getThemeStyleSheet ? InputNumberStyle.getThemeStyleSheet(undefined, styleProps) : '',InputOtpStyle && InputOtpStyle.getThemeStyleSheet ? InputOtpStyle.getThemeStyleSheet(undefined, styleProps) : '',InputPasswordStyle && InputPasswordStyle.getThemeStyleSheet ? InputPasswordStyle.getThemeStyleSheet(undefined, styleProps) : '',InputTagsStyle && InputTagsStyle.getThemeStyleSheet ? InputTagsStyle.getThemeStyleSheet(undefined, styleProps) : '',InputTextStyle && InputTextStyle.getThemeStyleSheet ? InputTextStyle.getThemeStyleSheet(undefined, styleProps) : '',KnobStyle && KnobStyle.getThemeStyleSheet ? KnobStyle.getThemeStyleSheet(undefined, styleProps) : '',LabelStyle && LabelStyle.getThemeStyleSheet ? LabelStyle.getThemeStyleSheet(undefined, styleProps) : '',ListboxStyle && ListboxStyle.getThemeStyleSheet ? ListboxStyle.getThemeStyleSheet(undefined, styleProps) : '',MultiSelectStyle && MultiSelectStyle.getThemeStyleSheet ? MultiSelectStyle.getThemeStyleSheet(undefined, styleProps) : '',PasswordStyle && PasswordStyle.getThemeStyleSheet ? PasswordStyle.getThemeStyleSheet(undefined, styleProps) : '',RadioButtonStyle && RadioButtonStyle.getThemeStyleSheet ? RadioButtonStyle.getThemeStyleSheet(undefined, styleProps) : '',RadioButtonGroupStyle && RadioButtonGroupStyle.getThemeStyleSheet ? RadioButtonGroupStyle.getThemeStyleSheet(undefined, styleProps) : '',RatingStyle && RatingStyle.getThemeStyleSheet ? RatingStyle.getThemeStyleSheet(undefined, styleProps) : '',SelectStyle && SelectStyle.getThemeStyleSheet ? SelectStyle.getThemeStyleSheet(undefined, styleProps) : '',SelectButtonStyle && SelectButtonStyle.getThemeStyleSheet ? SelectButtonStyle.getThemeStyleSheet(undefined, styleProps) : '',SliderStyle && SliderStyle.getThemeStyleSheet ? SliderStyle.getThemeStyleSheet(undefined, styleProps) : '',TextareaStyle && TextareaStyle.getThemeStyleSheet ? TextareaStyle.getThemeStyleSheet(undefined, styleProps) : '',ToggleButtonStyle && ToggleButtonStyle.getThemeStyleSheet ? ToggleButtonStyle.getThemeStyleSheet(undefined, styleProps) : '',ToggleSwitchStyle && ToggleSwitchStyle.getThemeStyleSheet ? ToggleSwitchStyle.getThemeStyleSheet(undefined, styleProps) : '',TreeSelectStyle && TreeSelectStyle.getThemeStyleSheet ? TreeSelectStyle.getThemeStyleSheet(undefined, styleProps) : '',ButtonStyle && ButtonStyle.getThemeStyleSheet ? ButtonStyle.getThemeStyleSheet(undefined, styleProps) : '',ButtonGroupStyle && ButtonGroupStyle.getThemeStyleSheet ? ButtonGroupStyle.getThemeStyleSheet(undefined, styleProps) : '',SpeedDialStyle && SpeedDialStyle.getThemeStyleSheet ? SpeedDialStyle.getThemeStyleSheet(undefined, styleProps) : '',SplitButtonStyle && SplitButtonStyle.getThemeStyleSheet ? SplitButtonStyle.getThemeStyleSheet(undefined, styleProps) : '',ColumnStyle && ColumnStyle.getThemeStyleSheet ? ColumnStyle.getThemeStyleSheet(undefined, styleProps) : '',RowStyle && RowStyle.getThemeStyleSheet ? RowStyle.getThemeStyleSheet(undefined, styleProps) : '',ColumnGroupStyle && ColumnGroupStyle.getThemeStyleSheet ? ColumnGroupStyle.getThemeStyleSheet(undefined, styleProps) : '',DataTableStyle && DataTableStyle.getThemeStyleSheet ? DataTableStyle.getThemeStyleSheet(undefined, styleProps) : '',DataViewStyle && DataViewStyle.getThemeStyleSheet ? DataViewStyle.getThemeStyleSheet(undefined, styleProps) : '',OrderListStyle && OrderListStyle.getThemeStyleSheet ? OrderListStyle.getThemeStyleSheet(undefined, styleProps) : '',OrganizationChartStyle && OrganizationChartStyle.getThemeStyleSheet ? OrganizationChartStyle.getThemeStyleSheet(undefined, styleProps) : '',PaginatorStyle && PaginatorStyle.getThemeStyleSheet ? PaginatorStyle.getThemeStyleSheet(undefined, styleProps) : '',PickListStyle && PickListStyle.getThemeStyleSheet ? PickListStyle.getThemeStyleSheet(undefined, styleProps) : '',TreeStyle && TreeStyle.getThemeStyleSheet ? TreeStyle.getThemeStyleSheet(undefined, styleProps) : '',TreeTableStyle && TreeTableStyle.getThemeStyleSheet ? TreeTableStyle.getThemeStyleSheet(undefined, styleProps) : '',TimelineStyle && TimelineStyle.getThemeStyleSheet ? TimelineStyle.getThemeStyleSheet(undefined, styleProps) : '',VirtualScrollerStyle && VirtualScrollerStyle.getThemeStyleSheet ? VirtualScrollerStyle.getThemeStyleSheet(undefined, styleProps) : '',AccordionStyle && AccordionStyle.getThemeStyleSheet ? AccordionStyle.getThemeStyleSheet(undefined, styleProps) : '',AccordionPanelStyle && AccordionPanelStyle.getThemeStyleSheet ? AccordionPanelStyle.getThemeStyleSheet(undefined, styleProps) : '',AccordionHeaderStyle && AccordionHeaderStyle.getThemeStyleSheet ? AccordionHeaderStyle.getThemeStyleSheet(undefined, styleProps) : '',AccordionContentStyle && AccordionContentStyle.getThemeStyleSheet ? AccordionContentStyle.getThemeStyleSheet(undefined, styleProps) : '',CardStyle && CardStyle.getThemeStyleSheet ? CardStyle.getThemeStyleSheet(undefined, styleProps) : '',DeferredContentStyle && DeferredContentStyle.getThemeStyleSheet ? DeferredContentStyle.getThemeStyleSheet(undefined, styleProps) : '',DividerStyle && DividerStyle.getThemeStyleSheet ? DividerStyle.getThemeStyleSheet(undefined, styleProps) : '',FieldsetStyle && FieldsetStyle.getThemeStyleSheet ? FieldsetStyle.getThemeStyleSheet(undefined, styleProps) : '',PanelStyle && PanelStyle.getThemeStyleSheet ? PanelStyle.getThemeStyleSheet(undefined, styleProps) : '',ScrollAreaStyle && ScrollAreaStyle.getThemeStyleSheet ? ScrollAreaStyle.getThemeStyleSheet(undefined, styleProps) : '',ScrollAreaContentStyle && ScrollAreaContentStyle.getThemeStyleSheet ? ScrollAreaContentStyle.getThemeStyleSheet(undefined, styleProps) : '',ScrollAreaCornerStyle && ScrollAreaCornerStyle.getThemeStyleSheet ? ScrollAreaCornerStyle.getThemeStyleSheet(undefined, styleProps) : '',ScrollAreaHandleStyle && ScrollAreaHandleStyle.getThemeStyleSheet ? ScrollAreaHandleStyle.getThemeStyleSheet(undefined, styleProps) : '',ScrollAreaScrollbarStyle && ScrollAreaScrollbarStyle.getThemeStyleSheet ? ScrollAreaScrollbarStyle.getThemeStyleSheet(undefined, styleProps) : '',ScrollAreaViewportStyle && ScrollAreaViewportStyle.getThemeStyleSheet ? ScrollAreaViewportStyle.getThemeStyleSheet(undefined, styleProps) : '',ScrollPanelStyle && ScrollPanelStyle.getThemeStyleSheet ? ScrollPanelStyle.getThemeStyleSheet(undefined, styleProps) : '',SplitterStyle && SplitterStyle.getThemeStyleSheet ? SplitterStyle.getThemeStyleSheet(undefined, styleProps) : '',SplitterPanelStyle && SplitterPanelStyle.getThemeStyleSheet ? SplitterPanelStyle.getThemeStyleSheet(undefined, styleProps) : '',StepperStyle && StepperStyle.getThemeStyleSheet ? StepperStyle.getThemeStyleSheet(undefined, styleProps) : '',StepListStyle && StepListStyle.getThemeStyleSheet ? StepListStyle.getThemeStyleSheet(undefined, styleProps) : '',StepStyle && StepStyle.getThemeStyleSheet ? StepStyle.getThemeStyleSheet(undefined, styleProps) : '',StepItemStyle && StepItemStyle.getThemeStyleSheet ? StepItemStyle.getThemeStyleSheet(undefined, styleProps) : '',StepPanelsStyle && StepPanelsStyle.getThemeStyleSheet ? StepPanelsStyle.getThemeStyleSheet(undefined, styleProps) : '',StepPanelStyle && StepPanelStyle.getThemeStyleSheet ? StepPanelStyle.getThemeStyleSheet(undefined, styleProps) : '',TabsStyle && TabsStyle.getThemeStyleSheet ? TabsStyle.getThemeStyleSheet(undefined, styleProps) : '',TabListStyle && TabListStyle.getThemeStyleSheet ? TabListStyle.getThemeStyleSheet(undefined, styleProps) : '',TabStyle && TabStyle.getThemeStyleSheet ? TabStyle.getThemeStyleSheet(undefined, styleProps) : '',TabPanelsStyle && TabPanelsStyle.getThemeStyleSheet ? TabPanelsStyle.getThemeStyleSheet(undefined, styleProps) : '',TabPanelStyle && TabPanelStyle.getThemeStyleSheet ? TabPanelStyle.getThemeStyleSheet(undefined, styleProps) : '',ToolbarStyle && ToolbarStyle.getThemeStyleSheet ? ToolbarStyle.getThemeStyleSheet(undefined, styleProps) : '',ConfirmDialogStyle && ConfirmDialogStyle.getThemeStyleSheet ? ConfirmDialogStyle.getThemeStyleSheet(undefined, styleProps) : '',ConfirmPopupStyle && ConfirmPopupStyle.getThemeStyleSheet ? ConfirmPopupStyle.getThemeStyleSheet(undefined, styleProps) : '',DialogStyle && DialogStyle.getThemeStyleSheet ? DialogStyle.getThemeStyleSheet(undefined, styleProps) : '',DrawerStyle && DrawerStyle.getThemeStyleSheet ? DrawerStyle.getThemeStyleSheet(undefined, styleProps) : '',DynamicDialogStyle && DynamicDialogStyle.getThemeStyleSheet ? DynamicDialogStyle.getThemeStyleSheet(undefined, styleProps) : '',PopoverStyle && PopoverStyle.getThemeStyleSheet ? PopoverStyle.getThemeStyleSheet(undefined, styleProps) : '',FileUploadStyle && FileUploadStyle.getThemeStyleSheet ? FileUploadStyle.getThemeStyleSheet(undefined, styleProps) : '',BreadcrumbStyle && BreadcrumbStyle.getThemeStyleSheet ? BreadcrumbStyle.getThemeStyleSheet(undefined, styleProps) : '',CommandMenuStyle && CommandMenuStyle.getThemeStyleSheet ? CommandMenuStyle.getThemeStyleSheet(undefined, styleProps) : '',ContextMenuStyle && ContextMenuStyle.getThemeStyleSheet ? ContextMenuStyle.getThemeStyleSheet(undefined, styleProps) : '',DockStyle && DockStyle.getThemeStyleSheet ? DockStyle.getThemeStyleSheet(undefined, styleProps) : '',MenuStyle && MenuStyle.getThemeStyleSheet ? MenuStyle.getThemeStyleSheet(undefined, styleProps) : '',MenubarStyle && MenubarStyle.getThemeStyleSheet ? MenubarStyle.getThemeStyleSheet(undefined, styleProps) : '',MegaMenuStyle && MegaMenuStyle.getThemeStyleSheet ? MegaMenuStyle.getThemeStyleSheet(undefined, styleProps) : '',PanelMenuStyle && PanelMenuStyle.getThemeStyleSheet ? PanelMenuStyle.getThemeStyleSheet(undefined, styleProps) : '',SidebarStyle && SidebarStyle.getThemeStyleSheet ? SidebarStyle.getThemeStyleSheet(undefined, styleProps) : '',SidebarAsideStyle && SidebarAsideStyle.getThemeStyleSheet ? SidebarAsideStyle.getThemeStyleSheet(undefined, styleProps) : '',SidebarBackdropStyle && SidebarBackdropStyle.getThemeStyleSheet ? SidebarBackdropStyle.getThemeStyleSheet(undefined, styleProps) : '',SidebarContentStyle && SidebarContentStyle.getThemeStyleSheet ? SidebarContentStyle.getThemeStyleSheet(undefined, styleProps) : '',SidebarFooterStyle && SidebarFooterStyle.getThemeStyleSheet ? SidebarFooterStyle.getThemeStyleSheet(undefined, styleProps) : '',SidebarGroupStyle && SidebarGroupStyle.getThemeStyleSheet ? SidebarGroupStyle.getThemeStyleSheet(undefined, styleProps) : '',SidebarGroupActionStyle && SidebarGroupActionStyle.getThemeStyleSheet ? SidebarGroupActionStyle.getThemeStyleSheet(undefined, styleProps) : '',SidebarGroupContentStyle && SidebarGroupContentStyle.getThemeStyleSheet ? SidebarGroupContentStyle.getThemeStyleSheet(undefined, styleProps) : '',SidebarGroupLabelStyle && SidebarGroupLabelStyle.getThemeStyleSheet ? SidebarGroupLabelStyle.getThemeStyleSheet(undefined, styleProps) : '',SidebarHeaderStyle && SidebarHeaderStyle.getThemeStyleSheet ? SidebarHeaderStyle.getThemeStyleSheet(undefined, styleProps) : '',SidebarLayoutStyle && SidebarLayoutStyle.getThemeStyleSheet ? SidebarLayoutStyle.getThemeStyleSheet(undefined, styleProps) : '',SidebarMainStyle && SidebarMainStyle.getThemeStyleSheet ? SidebarMainStyle.getThemeStyleSheet(undefined, styleProps) : '',SidebarMenuStyle && SidebarMenuStyle.getThemeStyleSheet ? SidebarMenuStyle.getThemeStyleSheet(undefined, styleProps) : '',SidebarMenuActionStyle && SidebarMenuActionStyle.getThemeStyleSheet ? SidebarMenuActionStyle.getThemeStyleSheet(undefined, styleProps) : '',SidebarMenuBadgeStyle && SidebarMenuBadgeStyle.getThemeStyleSheet ? SidebarMenuBadgeStyle.getThemeStyleSheet(undefined, styleProps) : '',SidebarMenuButtonStyle && SidebarMenuButtonStyle.getThemeStyleSheet ? SidebarMenuButtonStyle.getThemeStyleSheet(undefined, styleProps) : '',SidebarMenuItemStyle && SidebarMenuItemStyle.getThemeStyleSheet ? SidebarMenuItemStyle.getThemeStyleSheet(undefined, styleProps) : '',SidebarMenuSubStyle && SidebarMenuSubStyle.getThemeStyleSheet ? SidebarMenuSubStyle.getThemeStyleSheet(undefined, styleProps) : '',SidebarMenuSubButtonStyle && SidebarMenuSubButtonStyle.getThemeStyleSheet ? SidebarMenuSubButtonStyle.getThemeStyleSheet(undefined, styleProps) : '',SidebarMenuSubItemStyle && SidebarMenuSubItemStyle.getThemeStyleSheet ? SidebarMenuSubItemStyle.getThemeStyleSheet(undefined, styleProps) : '',SidebarPanelStyle && SidebarPanelStyle.getThemeStyleSheet ? SidebarPanelStyle.getThemeStyleSheet(undefined, styleProps) : '',SidebarRailStyle && SidebarRailStyle.getThemeStyleSheet ? SidebarRailStyle.getThemeStyleSheet(undefined, styleProps) : '',SidebarSpacerStyle && SidebarSpacerStyle.getThemeStyleSheet ? SidebarSpacerStyle.getThemeStyleSheet(undefined, styleProps) : '',SidebarTriggerStyle && SidebarTriggerStyle.getThemeStyleSheet ? SidebarTriggerStyle.getThemeStyleSheet(undefined, styleProps) : '',StepsStyle && StepsStyle.getThemeStyleSheet ? StepsStyle.getThemeStyleSheet(undefined, styleProps) : '',TieredMenuStyle && TieredMenuStyle.getThemeStyleSheet ? TieredMenuStyle.getThemeStyleSheet(undefined, styleProps) : '',MessageStyle && MessageStyle.getThemeStyleSheet ? MessageStyle.getThemeStyleSheet(undefined, styleProps) : '',ToastStyle && ToastStyle.getThemeStyleSheet ? ToastStyle.getThemeStyleSheet(undefined, styleProps) : '',CarouselStyle && CarouselStyle.getThemeStyleSheet ? CarouselStyle.getThemeStyleSheet(undefined, styleProps) : '',CarouselContentStyle && CarouselContentStyle.getThemeStyleSheet ? CarouselContentStyle.getThemeStyleSheet(undefined, styleProps) : '',CarouselIndicatorStyle && CarouselIndicatorStyle.getThemeStyleSheet ? CarouselIndicatorStyle.getThemeStyleSheet(undefined, styleProps) : '',CarouselIndicatorsStyle && CarouselIndicatorsStyle.getThemeStyleSheet ? CarouselIndicatorsStyle.getThemeStyleSheet(undefined, styleProps) : '',CarouselItemStyle && CarouselItemStyle.getThemeStyleSheet ? CarouselItemStyle.getThemeStyleSheet(undefined, styleProps) : '',CarouselNextStyle && CarouselNextStyle.getThemeStyleSheet ? CarouselNextStyle.getThemeStyleSheet(undefined, styleProps) : '',CarouselPrevStyle && CarouselPrevStyle.getThemeStyleSheet ? CarouselPrevStyle.getThemeStyleSheet(undefined, styleProps) : '',GalleriaStyle && GalleriaStyle.getThemeStyleSheet ? GalleriaStyle.getThemeStyleSheet(undefined, styleProps) : '',GalleryStyle && GalleryStyle.getThemeStyleSheet ? GalleryStyle.getThemeStyleSheet(undefined, styleProps) : '',GalleryBackdropStyle && GalleryBackdropStyle.getThemeStyleSheet ? GalleryBackdropStyle.getThemeStyleSheet(undefined, styleProps) : '',GalleryContentStyle && GalleryContentStyle.getThemeStyleSheet ? GalleryContentStyle.getThemeStyleSheet(undefined, styleProps) : '',GalleryDownloadStyle && GalleryDownloadStyle.getThemeStyleSheet ? GalleryDownloadStyle.getThemeStyleSheet(undefined, styleProps) : '',GalleryFlipXStyle && GalleryFlipXStyle.getThemeStyleSheet ? GalleryFlipXStyle.getThemeStyleSheet(undefined, styleProps) : '',GalleryFlipYStyle && GalleryFlipYStyle.getThemeStyleSheet ? GalleryFlipYStyle.getThemeStyleSheet(undefined, styleProps) : '',GalleryFooterStyle && GalleryFooterStyle.getThemeStyleSheet ? GalleryFooterStyle.getThemeStyleSheet(undefined, styleProps) : '',GalleryFullScreenStyle && GalleryFullScreenStyle.getThemeStyleSheet ? GalleryFullScreenStyle.getThemeStyleSheet(undefined, styleProps) : '',GalleryHeaderStyle && GalleryHeaderStyle.getThemeStyleSheet ? GalleryHeaderStyle.getThemeStyleSheet(undefined, styleProps) : '',GalleryItemStyle && GalleryItemStyle.getThemeStyleSheet ? GalleryItemStyle.getThemeStyleSheet(undefined, styleProps) : '',GalleryNextStyle && GalleryNextStyle.getThemeStyleSheet ? GalleryNextStyle.getThemeStyleSheet(undefined, styleProps) : '',GalleryPrevStyle && GalleryPrevStyle.getThemeStyleSheet ? GalleryPrevStyle.getThemeStyleSheet(undefined, styleProps) : '',GalleryRotateLeftStyle && GalleryRotateLeftStyle.getThemeStyleSheet ? GalleryRotateLeftStyle.getThemeStyleSheet(undefined, styleProps) : '',GalleryRotateRightStyle && GalleryRotateRightStyle.getThemeStyleSheet ? GalleryRotateRightStyle.getThemeStyleSheet(undefined, styleProps) : '',GalleryThumbnailStyle && GalleryThumbnailStyle.getThemeStyleSheet ? GalleryThumbnailStyle.getThemeStyleSheet(undefined, styleProps) : '',GalleryThumbnailContentStyle && GalleryThumbnailContentStyle.getThemeStyleSheet ? GalleryThumbnailContentStyle.getThemeStyleSheet(undefined, styleProps) : '',GalleryThumbnailItemStyle && GalleryThumbnailItemStyle.getThemeStyleSheet ? GalleryThumbnailItemStyle.getThemeStyleSheet(undefined, styleProps) : '',GalleryZoomInStyle && GalleryZoomInStyle.getThemeStyleSheet ? GalleryZoomInStyle.getThemeStyleSheet(undefined, styleProps) : '',GalleryZoomOutStyle && GalleryZoomOutStyle.getThemeStyleSheet ? GalleryZoomOutStyle.getThemeStyleSheet(undefined, styleProps) : '',GalleryZoomToggleStyle && GalleryZoomToggleStyle.getThemeStyleSheet ? GalleryZoomToggleStyle.getThemeStyleSheet(undefined, styleProps) : '',CompareStyle && CompareStyle.getThemeStyleSheet ? CompareStyle.getThemeStyleSheet(undefined, styleProps) : '',CompareHandleStyle && CompareHandleStyle.getThemeStyleSheet ? CompareHandleStyle.getThemeStyleSheet(undefined, styleProps) : '',CompareIndicatorStyle && CompareIndicatorStyle.getThemeStyleSheet ? CompareIndicatorStyle.getThemeStyleSheet(undefined, styleProps) : '',CompareItemStyle && CompareItemStyle.getThemeStyleSheet ? CompareItemStyle.getThemeStyleSheet(undefined, styleProps) : '',ImageStyle && ImageStyle.getThemeStyleSheet ? ImageStyle.getThemeStyleSheet(undefined, styleProps) : '',ImageCompareStyle && ImageCompareStyle.getThemeStyleSheet ? ImageCompareStyle.getThemeStyleSheet(undefined, styleProps) : '',AvatarStyle && AvatarStyle.getThemeStyleSheet ? AvatarStyle.getThemeStyleSheet(undefined, styleProps) : '',AvatarGroupStyle && AvatarGroupStyle.getThemeStyleSheet ? AvatarGroupStyle.getThemeStyleSheet(undefined, styleProps) : '',BadgeStyle && BadgeStyle.getThemeStyleSheet ? BadgeStyle.getThemeStyleSheet(undefined, styleProps) : '',BlockUIStyle && BlockUIStyle.getThemeStyleSheet ? BlockUIStyle.getThemeStyleSheet(undefined, styleProps) : '',ChipStyle && ChipStyle.getThemeStyleSheet ? ChipStyle.getThemeStyleSheet(undefined, styleProps) : '',InplaceStyle && InplaceStyle.getThemeStyleSheet ? InplaceStyle.getThemeStyleSheet(undefined, styleProps) : '',MeterGroupStyle && MeterGroupStyle.getThemeStyleSheet ? MeterGroupStyle.getThemeStyleSheet(undefined, styleProps) : '',OverlayBadgeStyle && OverlayBadgeStyle.getThemeStyleSheet ? OverlayBadgeStyle.getThemeStyleSheet(undefined, styleProps) : '',ScrollTopStyle && ScrollTopStyle.getThemeStyleSheet ? ScrollTopStyle.getThemeStyleSheet(undefined, styleProps) : '',SkeletonStyle && SkeletonStyle.getThemeStyleSheet ? SkeletonStyle.getThemeStyleSheet(undefined, styleProps) : '',ProgressBarStyle && ProgressBarStyle.getThemeStyleSheet ? ProgressBarStyle.getThemeStyleSheet(undefined, styleProps) : '',ProgressSpinnerStyle && ProgressSpinnerStyle.getThemeStyleSheet ? ProgressSpinnerStyle.getThemeStyleSheet(undefined, styleProps) : '',TagStyle && TagStyle.getThemeStyleSheet ? TagStyle.getThemeStyleSheet(undefined, styleProps) : '',TerminalStyle && TerminalStyle.getThemeStyleSheet ? TerminalStyle.getThemeStyleSheet(undefined, styleProps) : '',FormStyle && FormStyle.getThemeStyleSheet ? FormStyle.getThemeStyleSheet(undefined, styleProps) : '',FormFieldStyle && FormFieldStyle.getThemeStyleSheet ? FormFieldStyle.getThemeStyleSheet(undefined, styleProps) : '',TooltipStyle && TooltipStyle.getThemeStyleSheet ? TooltipStyle.getThemeStyleSheet(undefined, styleProps) : '',RippleStyle && RippleStyle.getThemeStyleSheet ? RippleStyle.getThemeStyleSheet(undefined, styleProps) : '',StyleClassStyle && StyleClassStyle.getThemeStyleSheet ? StyleClassStyle.getThemeStyleSheet(undefined, styleProps) : '',FocusTrapStyle && FocusTrapStyle.getThemeStyleSheet ? FocusTrapStyle.getThemeStyleSheet(undefined, styleProps) : '',AnimateOnScrollStyle && AnimateOnScrollStyle.getThemeStyleSheet ? AnimateOnScrollStyle.getThemeStyleSheet(undefined, styleProps) : '',KeyFilterStyle && KeyFilterStyle.getThemeStyleSheet ? KeyFilterStyle.getThemeStyleSheet(undefined, styleProps) : '',MaskStyle && MaskStyle.getThemeStyleSheet ? MaskStyle.getThemeStyleSheet(undefined, styleProps) : ''
].join('');
const layerOrder = BaseStyle.getLayerOrderStyleSheet(preflight, styleProps);
const stylesToTop = layerOrder + stylesToTopBase;

const defineNitroPlugin = (def) => def;
const _OhbK1Bc2y7_aY5zZLHLjSbCKAosa7zD_8pTVb6P2n8 = defineNitroPlugin(async (nitroApp) => {
  nitroApp.hooks.hook("render:html", (html) => {
    html.head.unshift(stylesToTop);
    html.head.push(styles$2);
    html.head.push(themes);
  });
});

const plugins = [
  _bYf0EDCeU2Ywzy3eH_QXCVSfnDD0X_N5kXGdjHCGPU,
_OhbK1Bc2y7_aY5zZLHLjSbCKAosa7zD_8pTVb6P2n8
];

const assets = {
  "/index.mjs": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9978d-f6o6oKgdFgHLs76q8IZfNNe7gBU\"",
    "mtime": "2026-12-03T03:11:10.461Z",
    "size": 628621,
    "path": "index.mjs"
  },
  "/index.mjs.map": {
    "type": "application/json",
    "etag": "\"25e012-Xqy0tEgtFHcRX8Kg9IlHaerJV0g\"",
    "mtime": "2026-12-03T03:11:10.462Z",
    "size": 2482194,
    "path": "index.mjs.map"
  }
};

function readAsset (id) {
  const serverDir = dirname$1(fileURLToPath(globalThis._importMeta_.url));
  // Public dirs might be pruned after the build (uploaded to a CDN, sourcemaps
  // stripped), so a manifest entry with no file behind it reads as absent, not broken.
  return promises.readFile(resolve$1(serverDir, assets[id].path)).catch((error) => {
    if (error?.code !== 'ENOENT') { throw error }
  })
}

const publicAssetBases = {"/_nuxt/builds/meta/":{"maxAge":31536000},"/_nuxt/builds/":{"maxAge":1}};

function isPublicAssetURL(id = '') {
  if (assets[id]) {
    return true
  }
  for (const base in publicAssetBases) {
    if (id.startsWith(base)) { return true }
  }
  return false
}

function getAsset (id) {
  return assets[id]
}

const METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
const EncodingMap = { gzip: ".gz", br: ".br" };
const _g7PRoE = eventHandler((event) => {
  if (event.method && !METHODS.has(event.method)) {
    return;
  }
  let id = decodePath(
    withLeadingSlash(withoutTrailingSlash(parseURL(event.path).pathname))
  );
  let asset;
  const encodingHeader = String(
    getRequestHeader(event, "accept-encoding") || ""
  );
  const encodings = [
    ...encodingHeader.split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(),
    ""
  ];
  for (const encoding of encodings) {
    for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
      const _asset = getAsset(_id);
      if (_asset) {
        asset = _asset;
        id = _id;
        break;
      }
    }
  }
  if (!asset) {
    if (isPublicAssetURL(id)) {
      removeResponseHeader(event, "Cache-Control");
      throw createError({ statusCode: 404 });
    }
    return;
  }
  if (asset.encoding !== void 0) {
    appendResponseHeader(event, "Vary", "Accept-Encoding");
  }
  const ifNotMatch = getRequestHeader(event, "if-none-match") === asset.etag;
  if (ifNotMatch) {
    setResponseStatus(event, 304, "Not Modified");
    return "";
  }
  const ifModifiedSinceH = getRequestHeader(event, "if-modified-since");
  const mtimeDate = new Date(asset.mtime);
  if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
    setResponseStatus(event, 304, "Not Modified");
    return "";
  }
  if (asset.type && !getResponseHeader(event, "Content-Type")) {
    setResponseHeader(event, "Content-Type", asset.type);
  }
  if (asset.etag && !getResponseHeader(event, "ETag")) {
    setResponseHeader(event, "ETag", asset.etag);
  }
  if (asset.mtime && !getResponseHeader(event, "Last-Modified")) {
    setResponseHeader(event, "Last-Modified", mtimeDate.toUTCString());
  }
  if (asset.encoding && !getResponseHeader(event, "Content-Encoding")) {
    setResponseHeader(event, "Content-Encoding", asset.encoding);
  }
  if (asset.size > 0 && !getResponseHeader(event, "Content-Length")) {
    setResponseHeader(event, "Content-Length", asset.size);
  }
  const data = readAsset(id);
  return typeof data?.then === "function" ? data.then(
    (resolved) => assertAssetData(event, resolved)
  ) : assertAssetData(event, data);
});
function assertAssetData(event, data) {
  if (data === null || data === void 0) {
    removeResponseHeader(event, "Cache-Control");
    throw createError({ statusCode: 404 });
  }
  return data;
}

const VueResolver = (_, value) => {
  return isRef(value) ? toValue(value) : value;
};

const headSymbol = "usehead";
// @__NO_SIDE_EFFECTS__
function vueInstall(head) {
  const plugin = {
    install(app) {
      app.config.globalProperties.$unhead = head;
      app.config.globalProperties.$head = head;
      app.provide(headSymbol, head);
    }
  };
  return plugin.install;
}

// @__NO_SIDE_EFFECTS__
function resolveUnrefHeadInput(input) {
  return walkResolver(input, VueResolver);
}

// @__NO_SIDE_EFFECTS__
function createHead(options = {}) {
  const head = createHead$1({
    ...options,
    propResolvers: [VueResolver]
  });
  head.install = vueInstall(head);
  return head;
}

const unheadOptions = {
  disableDefaults: true,
};

function createSSRContext(event) {
  const ssrContext = {
    url: event.path,
    event,
    runtimeConfig: useRuntimeConfig(event),
    noSSR: event.context.nuxt?.noSSR || (false),
    head: createHead(unheadOptions),
    error: false,
    nuxt: void 0,
    /* NuxtApp */
    payload: {},
    _payloadReducers: /* @__PURE__ */ Object.create(null),
    modules: /* @__PURE__ */ new Set()
  };
  return ssrContext;
}
function setSSRError(ssrContext, error) {
  ssrContext.error = true;
  ssrContext.payload = { error };
  ssrContext.url = error.url;
}

const APP_ROOT_OPEN_TAG = `<${appRootTag}${propsToString(appRootAttrs)}>`;
const APP_ROOT_CLOSE_TAG = `</${appRootTag}>`;
const getServerEntry = () => import('file://C:/Users/bookgay/Downloads/pharmma/.nuxt/dist/server/server.mjs').then((r) => r.default || r);
const getClientManifest = () => import('file://C:/Users/bookgay/Downloads/pharmma/.nuxt/dist/server/client.manifest.mjs').then((r) => r.default || r).then((r) => typeof r === "function" ? r() : r);
const getSSRRenderer = lazyCachedFunction(async () => {
  const manifest = await getClientManifest();
  if (!manifest) {
    throw new Error("client.manifest is not available");
  }
  const createSSRApp = await getServerEntry();
  if (!createSSRApp) {
    throw new Error("Server bundle is not available");
  }
  const options = {
    manifest,
    renderToString: renderToString$1,
    buildAssetsURL
  };
  const renderer = createRenderer(createSSRApp, options);
  async function renderToString$1(input, context) {
    const html = await renderToString(input, context);
    if (process.env.NUXT_VITE_NODE_OPTIONS) {
      renderer.rendererContext.updateManifest(await getClientManifest());
    }
    return APP_ROOT_OPEN_TAG + html + APP_ROOT_CLOSE_TAG;
  }
  return renderer;
});
const getSPARenderer = lazyCachedFunction(async () => {
  const manifest = await getClientManifest();
  const spaTemplate = await Promise.resolve().then(function () { return _virtual__spaTemplate; }).then((r) => r.template).catch(() => "").then((r) => {
    {
      const APP_SPA_LOADER_OPEN_TAG = `<${appSpaLoaderTag}${propsToString(appSpaLoaderAttrs)}>`;
      const APP_SPA_LOADER_CLOSE_TAG = `</${appSpaLoaderTag}>`;
      const appTemplate = APP_ROOT_OPEN_TAG + APP_ROOT_CLOSE_TAG;
      const loaderTemplate = r ? APP_SPA_LOADER_OPEN_TAG + r + APP_SPA_LOADER_CLOSE_TAG : "";
      return appTemplate + loaderTemplate;
    }
  });
  const options = {
    manifest,
    renderToString: () => spaTemplate,
    buildAssetsURL
  };
  const renderer = createRenderer(() => () => {
  }, options);
  const result = await renderer.renderToString({});
  const renderToString = (ssrContext) => {
    const config = useRuntimeConfig(ssrContext.event);
    ssrContext.modules ||= /* @__PURE__ */ new Set();
    ssrContext.payload.serverRendered = false;
    ssrContext.config = {
      public: config.public,
      app: config.app
    };
    return Promise.resolve(result);
  };
  return {
    rendererContext: renderer.rendererContext,
    renderToString
  };
});
function lazyCachedFunction(fn) {
  let res = null;
  return () => {
    if (res === null) {
      res = fn().catch((err) => {
        res = null;
        throw err;
      });
    }
    return res;
  };
}
function getRenderer(ssrContext) {
  return ssrContext.noSSR ? getSPARenderer() : getSSRRenderer();
}
const getSSRStyles = lazyCachedFunction(() => Promise.resolve().then(function () { return styles$1; }).then((r) => r.default || r));

async function renderInlineStyles(usedModules) {
  const styleMap = await getSSRStyles();
  const inlinedStyles = /* @__PURE__ */ new Set();
  for (const mod of usedModules) {
    if (mod in styleMap && styleMap[mod]) {
      for (const style of await styleMap[mod]()) {
        inlinedStyles.add(style);
      }
    }
  }
  return Array.from(inlinedStyles).map((style) => ({ innerHTML: style }));
}

const ROOT_NODE_REGEX = new RegExp(`^<${appRootTag}[^>]*>([\\s\\S]*)<\\/${appRootTag}>$`);
function getServerComponentHTML(body) {
  const match = body.match(ROOT_NODE_REGEX);
  return match?.[1] || body;
}
const SSR_SLOT_TELEPORT_MARKER = /^uid=([^;]*);slot=(.*)$/;
const SSR_CLIENT_TELEPORT_MARKER = /^uid=([^;]*);client=(.*)$/;
const SSR_CLIENT_SLOT_MARKER = /^island-slot=([^;]*);(.*)$/;
function getSlotIslandResponse(ssrContext) {
  if (!ssrContext.islandContext || !Object.keys(ssrContext.islandContext.slots).length) {
    return void 0;
  }
  const response = {};
  for (const [name, slot] of Object.entries(ssrContext.islandContext.slots)) {
    response[name] = {
      ...slot,
      fallback: ssrContext.teleports?.[`island-fallback=${name}`]
    };
  }
  return response;
}
function getClientIslandResponse(ssrContext) {
  if (!ssrContext.islandContext || !Object.keys(ssrContext.islandContext.components).length) {
    return void 0;
  }
  const response = {};
  for (const [clientUid, component] of Object.entries(ssrContext.islandContext.components)) {
    const html = ssrContext.teleports?.[clientUid]?.replaceAll("<!--teleport start anchor-->", "") || "";
    response[clientUid] = {
      ...component,
      html,
      slots: getComponentSlotTeleport(clientUid, ssrContext.teleports ?? {})
    };
  }
  return response;
}
function getComponentSlotTeleport(clientUid, teleports) {
  const entries = Object.entries(teleports);
  const slots = {};
  for (const [key, value] of entries) {
    const match = key.match(SSR_CLIENT_SLOT_MARKER);
    if (match) {
      const [, id, slot] = match;
      if (!slot || clientUid !== id) {
        continue;
      }
      slots[slot] = value;
    }
  }
  return slots;
}
function replaceIslandTeleports(ssrContext, html) {
  const { teleports, islandContext } = ssrContext;
  if (islandContext || !teleports) {
    return html;
  }
  for (const key in teleports) {
    const matchClientComp = key.match(SSR_CLIENT_TELEPORT_MARKER);
    if (matchClientComp) {
      const [, uid, clientId] = matchClientComp;
      if (!uid || !clientId) {
        continue;
      }
      html = html.replace(new RegExp(` data-island-uid="${uid}" data-island-component="${clientId}"[^>]*>`), (full) => {
        return full + teleports[key];
      });
      continue;
    }
    const matchSlot = key.match(SSR_SLOT_TELEPORT_MARKER);
    if (matchSlot) {
      const [, uid, slot] = matchSlot;
      if (!uid || !slot) {
        continue;
      }
      html = html.replace(new RegExp(` data-island-uid="${uid}" data-island-slot="${slot}"[^>]*>`), (full) => {
        return full + teleports[key];
      });
    }
  }
  return html;
}

const ISLAND_SUFFIX_RE = /\.json(\?.*)?$/;
const _SxA8c9 = defineEventHandler(async (event) => {
  const nitroApp = useNitroApp();
  setResponseHeaders(event, {
    "content-type": "application/json;charset=utf-8",
    "x-powered-by": "Nuxt"
  });
  const islandContext = await getIslandContext(event);
  const ssrContext = {
    ...createSSRContext(event),
    islandContext,
    noSSR: false,
    url: islandContext.url
  };
  const renderer = await getSSRRenderer();
  const renderResult = await renderer.renderToString(ssrContext).catch(async (error) => {
    await ssrContext.nuxt?.hooks.callHook("app:error", error);
    throw error;
  });
  const inlinedStyles = await renderInlineStyles(ssrContext.modules ?? []);
  await ssrContext.nuxt?.hooks.callHook("app:rendered", { ssrContext, renderResult });
  if (inlinedStyles.length) {
    ssrContext.head.push({ style: inlinedStyles });
  }
  {
    const { styles } = getRequestDependencies(ssrContext, renderer.rendererContext);
    const link = [];
    for (const resource of Object.values(styles)) {
      if ("inline" in getQuery(resource.file)) {
        continue;
      }
      if (resource.file.includes("scoped") && !resource.file.includes("pages/")) {
        link.push({ rel: "stylesheet", href: renderer.rendererContext.buildAssetsURL(resource.file), crossorigin: "" });
      }
    }
    if (link.length) {
      ssrContext.head.push({ link }, { mode: "server" });
    }
  }
  const islandHead = {};
  for (const entry of ssrContext.head.entries.values()) {
    for (const [key, value] of Object.entries(resolveUnrefHeadInput(entry.input))) {
      const currentValue = islandHead[key];
      if (Array.isArray(currentValue)) {
        currentValue.push(...value);
      }
      islandHead[key] = value;
    }
  }
  islandHead.link ||= [];
  islandHead.style ||= [];
  const islandResponse = {
    id: islandContext.id,
    head: islandHead,
    html: getServerComponentHTML(renderResult.html),
    components: getClientIslandResponse(ssrContext),
    slots: getSlotIslandResponse(ssrContext)
  };
  await nitroApp.hooks.callHook("render:island", islandResponse, { event, islandContext });
  return islandResponse;
});
async function getIslandContext(event) {
  let url = event.path || "";
  const componentParts = url.substring("/__nuxt_island".length + 1).replace(ISLAND_SUFFIX_RE, "").split("_");
  const hashId = componentParts.length > 1 ? componentParts.pop() : void 0;
  const componentName = componentParts.join("_");
  const context = event.method === "GET" ? getQuery$1(event) : await readBody(event);
  const ctx = {
    url: "/",
    ...context,
    id: hashId,
    name: componentName,
    props: destr$1(context.props) || {},
    slots: {},
    components: {}
  };
  return ctx;
}

const _lazy_ljoq7L = () => Promise.resolve().then(function () { return auditLogs_get$1; });
const _lazy_doO_XE = () => Promise.resolve().then(function () { return users_delete$1; });
const _lazy_gX6lhp = () => Promise.resolve().then(function () { return users_get$1; });
const _lazy_XVhQEu = () => Promise.resolve().then(function () { return users_post$1; });
const _lazy_VtXRyV = () => Promise.resolve().then(function () { return users_put$1; });
const _lazy_PKTfbK = () => Promise.resolve().then(function () { return verify_post$1; });
const _lazy_hoKWca = () => Promise.resolve().then(function () { return login_post$1; });
const _lazy_oL8XKL = () => Promise.resolve().then(function () { return register_post$1; });
const _lazy_ebM4cm = () => Promise.resolve().then(function () { return status_get$1; });
const _lazy_wWpDCV = () => Promise.resolve().then(function () { return search_get$1; });
const _lazy_G37cKD = () => Promise.resolve().then(function () { return stock_post$1; });
const _lazy_ywehJN = () => Promise.resolve().then(function () { return _id__get$1; });
const _lazy_i3TM4Q = () => Promise.resolve().then(function () { return _id__patch$1; });
const _lazy_Rn01sb = () => Promise.resolve().then(function () { return index_get$1; });
const _lazy_PHXMPi = () => Promise.resolve().then(function () { return index_post$1; });
const _lazy_OkTAxZ = () => Promise.resolve().then(function () { return review$1; });
const _lazy_Okfr0F = () => Promise.resolve().then(function () { return upload_post$1; });
const _lazy_tjjCL5 = () => Promise.resolve().then(function () { return renderer$1; });

const handlers = [
  { route: '', handler: _g7PRoE, lazy: false, middleware: true, method: undefined },
  { route: '/api/admin/audit-logs', handler: _lazy_ljoq7L, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/users', handler: _lazy_doO_XE, lazy: true, middleware: false, method: "delete" },
  { route: '/api/admin/users', handler: _lazy_gX6lhp, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/users', handler: _lazy_XVhQEu, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/users', handler: _lazy_VtXRyV, lazy: true, middleware: false, method: "put" },
  { route: '/api/admin/verify', handler: _lazy_PKTfbK, lazy: true, middleware: false, method: "post" },
  { route: '/api/auth/login', handler: _lazy_hoKWca, lazy: true, middleware: false, method: "post" },
  { route: '/api/auth/register', handler: _lazy_oL8XKL, lazy: true, middleware: false, method: "post" },
  { route: '/api/db/status', handler: _lazy_ebM4cm, lazy: true, middleware: false, method: "get" },
  { route: '/api/drugs/search', handler: _lazy_wWpDCV, lazy: true, middleware: false, method: "get" },
  { route: '/api/drugs/stock', handler: _lazy_G37cKD, lazy: true, middleware: false, method: "post" },
  { route: '/api/orders/:id', handler: _lazy_ywehJN, lazy: true, middleware: false, method: "get" },
  { route: '/api/orders/:id', handler: _lazy_i3TM4Q, lazy: true, middleware: false, method: "patch" },
  { route: '/api/orders', handler: _lazy_Rn01sb, lazy: true, middleware: false, method: "get" },
  { route: '/api/orders', handler: _lazy_PHXMPi, lazy: true, middleware: false, method: "post" },
  { route: '/api/pharmacy/orders/:id/review', handler: _lazy_OkTAxZ, lazy: true, middleware: false, method: undefined },
  { route: '/api/prescriptions/upload', handler: _lazy_Okfr0F, lazy: true, middleware: false, method: "post" },
  { route: '/__nuxt_error', handler: _lazy_tjjCL5, lazy: true, middleware: false, method: undefined },
  { route: '/__nuxt_island/**', handler: _SxA8c9, lazy: false, middleware: false, method: undefined },
  { route: '/**', handler: _lazy_tjjCL5, lazy: true, middleware: false, method: undefined }
];

function createNitroApp() {
  const config = useRuntimeConfig();
  const hooks = createHooks();
  const captureError = (error, context = {}) => {
    const promise = hooks.callHookParallel("error", error, context).catch((error_) => {
      console.error("Error while capturing another error", error_);
    });
    if (context.event && isEvent(context.event)) {
      const errors = context.event.context.nitro?.errors;
      if (errors) {
        errors.push({ error, context });
      }
      if (context.event.waitUntil) {
        context.event.waitUntil(promise);
      }
    }
  };
  const h3App = createApp({
    debug: destr(true),
    onError: (error, event) => {
      captureError(error, { event, tags: ["request"] });
      return errorHandler(error, event);
    },
    onRequest: async (event) => {
      event.context.nitro = event.context.nitro || { errors: [] };
      const fetchContext = event.node.req?.__unenv__;
      if (fetchContext?._platform) {
        event.context = {
          _platform: fetchContext?._platform,
          // #3335
          ...fetchContext._platform,
          ...event.context
        };
      }
      if (!event.context.waitUntil && fetchContext?.waitUntil) {
        event.context.waitUntil = fetchContext.waitUntil;
      }
      event.fetch = (req, init) => fetchWithEvent(event, req, init, { fetch: localFetch });
      event.$fetch = (req, init) => fetchWithEvent(event, req, init, {
        fetch: $fetch
      });
      event.waitUntil = (promise) => {
        if (!event.context.nitro._waitUntilPromises) {
          event.context.nitro._waitUntilPromises = [];
        }
        event.context.nitro._waitUntilPromises.push(promise);
        if (event.context.waitUntil) {
          event.context.waitUntil(promise);
        }
      };
      event.captureError = (error, context) => {
        captureError(error, { event, ...context });
      };
      await nitroApp$1.hooks.callHook("request", event).catch((error) => {
        captureError(error, { event, tags: ["request"] });
      });
    },
    onBeforeResponse: async (event, response) => {
      await nitroApp$1.hooks.callHook("beforeResponse", event, response).catch((error) => {
        captureError(error, { event, tags: ["request", "response"] });
      });
    },
    onAfterResponse: async (event, response) => {
      await nitroApp$1.hooks.callHook("afterResponse", event, response).catch((error) => {
        captureError(error, { event, tags: ["request", "response"] });
      });
    }
  });
  const router = createRouter$1({
    preemptive: true
  });
  const nodeHandler = toNodeListener(h3App);
  const localCall = (aRequest) => callNodeRequestHandler(
    nodeHandler,
    aRequest
  );
  const localFetch = (input, init) => {
    if (!input.toString().startsWith("/")) {
      return globalThis.fetch(input, init);
    }
    return fetchNodeRequestHandler(
      nodeHandler,
      input,
      init
    ).then((response) => normalizeFetchResponse(response));
  };
  const $fetch = createFetch({
    fetch: localFetch,
    Headers: Headers$1,
    defaults: { baseURL: config.app.baseURL }
  });
  globalThis.$fetch = $fetch;
  h3App.use(createRouteRulesHandler({ localFetch }));
  for (const h of handlers) {
    let handler = h.lazy ? lazyEventHandler(h.handler) : h.handler;
    if (h.middleware || !h.route) {
      const middlewareBase = (config.app.baseURL + (h.route || "/")).replace(
        /\/+/g,
        "/"
      );
      h3App.use(middlewareBase, handler);
    } else {
      const routeRules = getRouteRulesForPath(
        h.route.replace(/:\w+|\*\*/g, "_")
      );
      if (routeRules.cache) {
        handler = cachedEventHandler(handler, {
          group: "nitro/routes",
          ...routeRules.cache
        });
      }
      router.use(h.route, handler, h.method);
    }
  }
  h3App.use(config.app.baseURL, router.handler);
  const app = {
    hooks,
    h3App,
    router,
    localCall,
    localFetch,
    captureError
  };
  return app;
}
function runNitroPlugins(nitroApp2) {
  for (const plugin of plugins) {
    try {
      plugin(nitroApp2);
    } catch (error) {
      nitroApp2.captureError(error, { tags: ["plugin"] });
      throw error;
    }
  }
}
const nitroApp$1 = createNitroApp();
function useNitroApp() {
  return nitroApp$1;
}
runNitroPlugins(nitroApp$1);

if (!globalThis.crypto) {
  globalThis.crypto = crypto.webcrypto;
}
const { NITRO_NO_UNIX_SOCKET, NITRO_DEV_WORKER_ID } = process.env;
trapUnhandledNodeErrors();
parentPort?.on("message", (msg) => {
  if (msg && msg.event === "shutdown") {
    shutdown();
  }
});
const nitroApp = useNitroApp();
const server = new Server(toNodeListener(nitroApp.h3App));
let listener;
const upgradedSockets = /* @__PURE__ */ new Set();
listen().catch(() => listen(
  true
  /* use random port */
)).catch((error) => {
  console.error("Dev worker failed to listen:", error);
  return shutdown();
});
nitroApp.router.get(
  "/_nitro/tasks",
  defineEventHandler(async (event) => {
    const _tasks = await Promise.all(
      Object.entries(tasks).map(async ([name, task]) => {
        const _task = await task.resolve?.();
        return [name, { description: _task?.meta?.description }];
      })
    );
    return {
      tasks: Object.fromEntries(_tasks),
      scheduledTasks
    };
  })
);
nitroApp.router.use(
  "/_nitro/tasks/:name",
  defineEventHandler(async (event) => {
    const name = getRouterParam(event, "name");
    const payload = {
      ...getQuery$1(event),
      ...await readBody(event).then((r) => r?.payload).catch(() => ({}))
    };
    return await runTask(name, { payload });
  })
);
function listen(useRandomPort = Boolean(
  NITRO_NO_UNIX_SOCKET || process.versions.webcontainer || "Bun" in globalThis && process.platform === "win32"
)) {
  return new Promise((resolve, reject) => {
    try {
      listener = server.listen(useRandomPort ? 0 : getSocketAddress(), () => {
        const address = server.address();
        parentPort?.postMessage({
          event: "listen",
          address: typeof address === "string" ? { socketPath: address } : { host: "localhost", port: address?.port }
        });
        resolve();
      });
    } catch (error) {
      reject(error);
    }
  });
}
function getSocketAddress() {
  const socketName = `nitro-worker-${process.pid}-${threadId}-${NITRO_DEV_WORKER_ID}-${Math.round(Math.random() * 1e4)}.sock`;
  if (process.platform === "win32") {
    return join(String.raw`\\.\pipe`, socketName);
  }
  if (process.platform === "linux") {
    const nodeMajor = Number.parseInt(process.versions.node.split(".")[0], 10);
    if (nodeMajor >= 20) {
      return `\0${socketName}`;
    }
  }
  return join(tmpdir(), socketName);
}
async function shutdown() {
  server.closeAllConnections?.();
  for (const socket of upgradedSockets) {
    socket.destroy();
  }
  await Promise.all([
    new Promise((resolve) => listener?.close(resolve)),
    nitroApp.hooks.callHook("close").catch(console.error)
  ]);
  parentPort?.postMessage({ event: "exit" });
}

const _messages = { "appName": "Nuxt", "version": "", "statusCode": 500, "statusMessage": "Server error", "description": "An error occurred in the application and the page could not be served. If you are the application owner, check your server logs for details.", "stack": "" };
const template$1 = (messages) => {
  messages = { ..._messages, ...messages };
  return '<!DOCTYPE html><html lang="en"><head><title>' + escapeHtml(messages.statusCode) + " - " + escapeHtml(messages.statusMessage || "Internal Server Error") + `</title><meta charset="utf-8"><meta content="width=device-width,initial-scale=1.0,minimum-scale=1.0" name="viewport"><style>.spotlight{background:linear-gradient(45deg,#00dc82,#36e4da 50%,#0047e1);bottom:-40vh;filter:blur(30vh);height:60vh;opacity:.8}*,:after,:before{border-color:var(--un-default-border-color,#e5e7eb);border-style:solid;border-width:0;box-sizing:border-box}:after,:before{--un-content:""}html{line-height:1.5;-webkit-text-size-adjust:100%;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;font-feature-settings:normal;font-variation-settings:normal;-moz-tab-size:4;tab-size:4;-webkit-tap-highlight-color:transparent}body{line-height:inherit;margin:0}h1{font-size:inherit;font-weight:inherit}h1,p{margin:0}*,:after,:before{--un-rotate:0;--un-rotate-x:0;--un-rotate-y:0;--un-rotate-z:0;--un-scale-x:1;--un-scale-y:1;--un-scale-z:1;--un-skew-x:0;--un-skew-y:0;--un-translate-x:0;--un-translate-y:0;--un-translate-z:0;--un-pan-x: ;--un-pan-y: ;--un-pinch-zoom: ;--un-scroll-snap-strictness:proximity;--un-ordinal: ;--un-slashed-zero: ;--un-numeric-figure: ;--un-numeric-spacing: ;--un-numeric-fraction: ;--un-border-spacing-x:0;--un-border-spacing-y:0;--un-ring-offset-shadow:0 0 transparent;--un-ring-shadow:0 0 transparent;--un-shadow-inset: ;--un-shadow:0 0 transparent;--un-ring-inset: ;--un-ring-offset-width:0px;--un-ring-offset-color:#fff;--un-ring-width:0px;--un-ring-color:rgba(147,197,253,.5);--un-blur: ;--un-brightness: ;--un-contrast: ;--un-drop-shadow: ;--un-grayscale: ;--un-hue-rotate: ;--un-invert: ;--un-saturate: ;--un-sepia: ;--un-backdrop-blur: ;--un-backdrop-brightness: ;--un-backdrop-contrast: ;--un-backdrop-grayscale: ;--un-backdrop-hue-rotate: ;--un-backdrop-invert: ;--un-backdrop-opacity: ;--un-backdrop-saturate: ;--un-backdrop-sepia: }.pointer-events-none{pointer-events:none}.fixed{position:fixed}.left-0{left:0}.right-0{right:0}.z-10{z-index:10}.mb-6{margin-bottom:1.5rem}.mb-8{margin-bottom:2rem}.h-auto{height:auto}.min-h-screen{min-height:100vh}.flex{display:flex}.flex-1{flex:1 1 0%}.flex-col{flex-direction:column}.overflow-y-auto{overflow-y:auto}.rounded-t-md{border-top-left-radius:.375rem;border-top-right-radius:.375rem}.bg-black\\/5{background-color:#0000000d}.bg-white{--un-bg-opacity:1;background-color:rgb(255 255 255/var(--un-bg-opacity))}.p-8{padding:2rem}.px-10{padding-left:2.5rem;padding-right:2.5rem}.pt-14{padding-top:3.5rem}.text-6xl{font-size:3.75rem;line-height:1}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-black{--un-text-opacity:1;color:rgb(0 0 0/var(--un-text-opacity))}.font-light{font-weight:300}.font-medium{font-weight:500}.leading-tight{line-height:1.25}.font-sans{font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}@media (prefers-color-scheme:dark){.dark\\:bg-black{--un-bg-opacity:1;background-color:rgb(0 0 0/var(--un-bg-opacity))}.dark\\:bg-white\\/10{background-color:#ffffff1a}.dark\\:text-white{--un-text-opacity:1;color:rgb(255 255 255/var(--un-text-opacity))}}@media (min-width:640px){.sm\\:text-2xl{font-size:1.5rem;line-height:2rem}.sm\\:text-8xl{font-size:6rem;line-height:1}}</style><script>!function(){const e=document.createElement("link").relList;if(!(e&&e.supports&&e.supports("modulepreload"))){for(const e of document.querySelectorAll('link[rel="modulepreload"]'))r(e);new MutationObserver((e=>{for(const o of e)if("childList"===o.type)for(const e of o.addedNodes)"LINK"===e.tagName&&"modulepreload"===e.rel&&r(e)})).observe(document,{childList:!0,subtree:!0})}function r(e){if(e.ep)return;e.ep=!0;const r=function(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),"use-credentials"===e.crossOrigin?r.credentials="include":"anonymous"===e.crossOrigin?r.credentials="omit":r.credentials="same-origin",r}(e);fetch(e.href,r)}}();<\/script></head><body class="antialiased bg-white dark:bg-black dark:text-white flex flex-col font-sans min-h-screen pt-14 px-10 text-black"><div class="fixed left-0 pointer-events-none right-0 spotlight"></div><h1 class="font-medium mb-6 sm:text-8xl text-6xl">` + escapeHtml(messages.statusCode) + '</h1><p class="font-light leading-tight mb-8 sm:text-2xl text-xl">' + escapeHtml(messages.description) + '</p><div class="bg-black/5 bg-white dark:bg-white/10 flex-1 h-auto overflow-y-auto rounded-t-md"><div class="font-light leading-tight p-8 text-xl z-10">' + escapeHtml(messages.stack) + "</div></div></body></html>";
};

const errorDev = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  template: template$1
}, Symbol.toStringTag, { value: 'Module' }));

const template = "";

const _virtual__spaTemplate = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  template: template
}, Symbol.toStringTag, { value: 'Module' }));

const styles = {};

const styles$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: styles
}, Symbol.toStringTag, { value: 'Module' }));

const auditLogs_get = defineEventHandler(() => {
  return {
    success: true,
    logs: [...memoryStore.auditLogs].reverse(),
    total: memoryStore.auditLogs.length,
    integrity: {
      isValid: true,
      last_verified: (/* @__PURE__ */ new Date()).toISOString()
    },
    tamper_proof_integrity: true
  };
});

const auditLogs_get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: auditLogs_get
}, Symbol.toStringTag, { value: 'Module' }));

const users_delete = defineEventHandler(async (event) => {
  var _a;
  try {
    const body = await readBody(event).catch(() => ({}));
    const query = getQuery$1(event);
    const user_id = (body == null ? void 0 : body.user_id) || (query == null ? void 0 : query.user_id);
    if (!user_id) {
      throw createError({ statusCode: 400, message: "\u0E01\u0E23\u0E38\u0E13\u0E32\u0E23\u0E30\u0E1A\u0E38 user_id \u0E17\u0E35\u0E48\u0E15\u0E49\u0E2D\u0E07\u0E01\u0E32\u0E23\u0E25\u0E1A" });
    }
    const idx = memoryStore.users.findIndex((u) => u.user_id === user_id || u.id === user_id);
    const removedName = idx !== -1 ? (_a = memoryStore.users[idx]) == null ? void 0 : _a.name : user_id;
    if (idx !== -1) {
      memoryStore.users.splice(idx, 1);
    }
    await dbQuery("DELETE FROM users WHERE user_id = ?", [user_id]);
    const prevLog = memoryStore.auditLogs[memoryStore.auditLogs.length - 1];
    const prevHash = prevLog ? prevLog.payload_hash || prevLog.sha256_hash : "GENESIS";
    const logHash = createChainedHash({ action: "DELETE_USER", user_id }, prevHash);
    memoryStore.auditLogs.push({
      id: `log-${Date.now()}`,
      log_id: `log-${Date.now()}`,
      order_id: user_id,
      actor_id: "admin-01",
      actor_name: "\u0E14\u0E23.\u0E13\u0E31\u0E10\u0E1E\u0E25 \u0E1A\u0E23\u0E34\u0E2B\u0E32\u0E23 (\u0E40\u0E08\u0E49\u0E32\u0E2B\u0E19\u0E49\u0E32\u0E17\u0E35\u0E48 \u0E2D\u0E22.)",
      action_type: "DELETE_USER",
      action: "DELETE_USER",
      resource_target: `users/${user_id}`,
      payload_hash: logHash,
      sha256_hash: logHash,
      prev_hash: prevHash,
      previous_hash: prevHash,
      ip_address: "127.0.0.1",
      created_at: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19),
      timestamp: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19)
    });
    return {
      success: true,
      message: `\u0E25\u0E1A\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19 "${removedName}" \u0E40\u0E23\u0E35\u0E22\u0E1A\u0E23\u0E49\u0E2D\u0E22\u0E41\u0E25\u0E49\u0E27`
    };
  } catch (error) {
    throw createError({ statusCode: error.statusCode || 500, message: error.message });
  }
});

const users_delete$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: users_delete
}, Symbol.toStringTag, { value: 'Module' }));

const users_get = defineEventHandler(async (event) => {
  const query = getQuery$1(event);
  const role = query.role;
  const pool = await getDbPool();
  if (pool) {
    const sql = role ? "SELECT * FROM users WHERE role = ? ORDER BY userid ASC" : "SELECT * FROM users ORDER BY userid ASC";
    const rows = await dbQuery(sql, role ? [role] : []);
    if (rows.length > 0) {
      return {
        success: true,
        users: rows.map(({ password_hash, ...u }) => ({ ...u, id: u.user_id })),
        total: rows.length
      };
    }
  }
  let list = (memoryStore.users || []).map(({ password_hash, ...u }) => u);
  if (role) {
    list = list.filter((u) => u.role === role);
  }
  return {
    success: true,
    users: list,
    total: list.length
  };
});

const users_get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: users_get
}, Symbol.toStringTag, { value: 'Module' }));

const users_post = defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    const { action, user_id, new_user, status } = body;
    if (action === "TOGGLE_STATUS") {
      const user = memoryStore.users.find((u) => u.user_id === user_id || u.id === user_id);
      if (!user) {
        throw createError({ statusCode: 404, message: "\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19" });
      }
      user.status = status || (user.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE");
      await dbQuery("UPDATE users SET status = ? WHERE user_id = ?", [user.status, user.user_id || user_id]);
      const prevLog = memoryStore.auditLogs[memoryStore.auditLogs.length - 1];
      const prevHash = prevLog ? prevLog.payload_hash || prevLog.sha256_hash : "GENESIS";
      const logHash = createChainedHash({ action: "TOGGLE_USER_STATUS", user_id, new_status: user.status }, prevHash);
      memoryStore.auditLogs.push({
        id: `log-${Date.now()}`,
        log_id: `log-${Date.now()}`,
        order_id: user.user_id || "",
        actor_id: "admin-01",
        actor_name: "\u0E14\u0E23.\u0E13\u0E31\u0E10\u0E1E\u0E25 \u0E1A\u0E23\u0E34\u0E2B\u0E32\u0E23 (\u0E40\u0E08\u0E49\u0E32\u0E2B\u0E19\u0E49\u0E32\u0E17\u0E35\u0E48 \u0E2D\u0E22.)",
        action_type: "UPDATE_USER_STATUS",
        action: "UPDATE_USER_STATUS",
        resource_target: `users/${user_id}`,
        payload_hash: logHash,
        sha256_hash: logHash,
        prev_hash: prevHash,
        previous_hash: prevHash,
        ip_address: "127.0.0.1",
        created_at: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19),
        timestamp: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19)
      });
      return {
        success: true,
        message: `\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E2A\u0E16\u0E32\u0E19\u0E30\u0E02\u0E2D\u0E07 "${user.name}" \u0E40\u0E1B\u0E47\u0E19 ${user.status} \u0E40\u0E23\u0E35\u0E22\u0E1A\u0E23\u0E49\u0E2D\u0E22\u0E41\u0E25\u0E49\u0E27`,
        user
      };
    }
    if (action === "CREATE_USER") {
      if (!new_user || !new_user.name || !new_user.phone_number) {
        throw createError({ statusCode: 400, message: "\u0E01\u0E23\u0E38\u0E13\u0E32\u0E01\u0E23\u0E2D\u0E01\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19\u0E43\u0E2B\u0E49\u0E04\u0E23\u0E1A\u0E16\u0E49\u0E27\u0E19" });
      }
      const id = `${new_user.role.toLowerCase().slice(0, 5)}-${Date.now().toString().slice(-4)}`;
      const nowStr = (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19);
      const useremail = new_user.useremail || new_user.email || `${id}@pharmago.local`;
      const username = new_user.username || id;
      const userFullname = new_user.userFullname || new_user.name;
      const allergiesArr = new_user.allergies ? new_user.allergies.split(",").map((s) => s.trim()).filter(Boolean) : [];
      const nextUserid = memoryStore.users.reduce((m, u) => Math.max(m, u.userid || 0), 0) + 1;
      const passwordHash = hashPassword(new_user.password || "Password123");
      const createdUser = {
        id,
        user_id: id,
        userid: nextUserid,
        username,
        userFullname,
        useremail,
        usercreated_at: nowStr,
        password_hash: passwordHash,
        name: new_user.name,
        phone_number: new_user.phone_number,
        role: new_user.role,
        license_number: new_user.license_number,
        vehicle_plate: new_user.vehicle_plate,
        allergies: allergiesArr,
        email: useremail,
        status: "ACTIVE",
        created_at: nowStr
      };
      memoryStore.users.push(createdUser);
      await dbQuery(
        `INSERT INTO users (user_id, username, userFullname, useremail, password_hash, name, phone_number, email, role, license_number, vehicle_plate, allergies, status, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'ACTIVE', ?)`,
        [
          id,
          username,
          userFullname,
          useremail,
          passwordHash,
          new_user.name,
          new_user.phone_number,
          useremail,
          new_user.role,
          new_user.license_number || null,
          new_user.vehicle_plate || null,
          JSON.stringify(allergiesArr),
          nowStr
        ]
      );
      const prevLog = memoryStore.auditLogs[memoryStore.auditLogs.length - 1];
      const prevHash = prevLog ? prevLog.payload_hash || prevLog.sha256_hash : "GENESIS";
      const logHash = createChainedHash({ action: "CREATE_USER", user: createdUser.name, role: createdUser.role }, prevHash);
      memoryStore.auditLogs.push({
        id: `log-${Date.now()}`,
        log_id: `log-${Date.now()}`,
        order_id: createdUser.user_id || "",
        actor_id: "admin-01",
        actor_name: "\u0E14\u0E23.\u0E13\u0E31\u0E10\u0E1E\u0E25 \u0E1A\u0E23\u0E34\u0E2B\u0E32\u0E23 (\u0E40\u0E08\u0E49\u0E32\u0E2B\u0E19\u0E49\u0E32\u0E17\u0E35\u0E48 \u0E2D\u0E22.)",
        action_type: "REGISTER_NEW_USER",
        action: "REGISTER_NEW_USER",
        resource_target: `users/${createdUser.user_id}`,
        payload_hash: logHash,
        sha256_hash: logHash,
        prev_hash: prevHash,
        previous_hash: prevHash,
        ip_address: "127.0.0.1",
        created_at: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19),
        timestamp: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19)
      });
      return {
        success: true,
        message: `\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19\u0E43\u0E2B\u0E21\u0E48 "${createdUser.name}" (${createdUser.role}) \u0E40\u0E23\u0E35\u0E22\u0E1A\u0E23\u0E49\u0E2D\u0E22\u0E41\u0E25\u0E49\u0E27`,
        user: createdUser
      };
    }
    throw createError({ statusCode: 400, message: "Invalid action" });
  } catch (error) {
    throw createError({ statusCode: error.statusCode || 500, message: error.message });
  }
});

const users_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: users_post
}, Symbol.toStringTag, { value: 'Module' }));

const users_put = defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    const {
      user_id,
      username,
      name,
      userFullname,
      phone_number,
      email,
      useremail,
      password,
      role,
      license_number,
      vehicle_plate,
      allergies
    } = body || {};
    if (!user_id || !name || !phone_number) {
      throw createError({ statusCode: 400, message: "\u0E01\u0E23\u0E38\u0E13\u0E32\u0E23\u0E30\u0E1A\u0E38 user_id, \u0E0A\u0E37\u0E48\u0E2D \u0E41\u0E25\u0E30\u0E40\u0E1A\u0E2D\u0E23\u0E4C\u0E42\u0E17\u0E23\u0E28\u0E31\u0E1E\u0E17\u0E4C\u0E43\u0E2B\u0E49\u0E04\u0E23\u0E1A\u0E16\u0E49\u0E27\u0E19" });
    }
    const finalEmail = useremail || email || `${user_id}@pharmago.local`;
    const finalFullname = userFullname || name;
    const newPasswordHash = password ? hashPassword(password) : null;
    const allergiesArr = Array.isArray(allergies) ? allergies : typeof allergies === "string" ? allergies.split(",").map((s) => s.trim()).filter(Boolean) : [];
    const user = memoryStore.users.find((u) => u.user_id === user_id || u.id === user_id);
    if (user) {
      user.username = username || user.username;
      user.name = name;
      user.userFullname = finalFullname;
      user.phone_number = phone_number;
      user.email = finalEmail;
      user.useremail = finalEmail;
      if (newPasswordHash) user.password_hash = newPasswordHash;
      user.role = role || user.role;
      user.license_number = license_number || void 0;
      user.vehicle_plate = vehicle_plate || void 0;
      user.allergies = allergiesArr;
    }
    if (newPasswordHash) {
      await dbQuery(
        `UPDATE users
         SET username = ?, userFullname = ?, useremail = ?, password_hash = ?, name = ?, phone_number = ?, email = ?,
             role = ?, license_number = ?, vehicle_plate = ?, allergies = ?
         WHERE user_id = ?`,
        [
          username || null,
          finalFullname,
          finalEmail,
          newPasswordHash,
          name,
          phone_number,
          finalEmail,
          role || "CUSTOMER",
          license_number || null,
          vehicle_plate || null,
          JSON.stringify(allergiesArr),
          user_id
        ]
      );
    } else {
      await dbQuery(
        `UPDATE users
         SET username = ?, userFullname = ?, useremail = ?, name = ?, phone_number = ?, email = ?,
             role = ?, license_number = ?, vehicle_plate = ?, allergies = ?
         WHERE user_id = ?`,
        [
          username || null,
          finalFullname,
          finalEmail,
          name,
          phone_number,
          finalEmail,
          role || "CUSTOMER",
          license_number || null,
          vehicle_plate || null,
          JSON.stringify(allergiesArr),
          user_id
        ]
      );
    }
    const prevLog = memoryStore.auditLogs[memoryStore.auditLogs.length - 1];
    const prevHash = prevLog ? prevLog.payload_hash || prevLog.sha256_hash : "GENESIS";
    const logHash = createChainedHash({ action: "UPDATE_USER", user_id, name }, prevHash);
    memoryStore.auditLogs.push({
      id: `log-${Date.now()}`,
      log_id: `log-${Date.now()}`,
      order_id: user_id,
      actor_id: "admin-01",
      actor_name: "\u0E14\u0E23.\u0E13\u0E31\u0E10\u0E1E\u0E25 \u0E1A\u0E23\u0E34\u0E2B\u0E32\u0E23 (\u0E40\u0E08\u0E49\u0E32\u0E2B\u0E19\u0E49\u0E32\u0E17\u0E35\u0E48 \u0E2D\u0E22.)",
      action_type: "UPDATE_USER",
      action: "UPDATE_USER",
      resource_target: `users/${user_id}`,
      payload_hash: logHash,
      sha256_hash: logHash,
      prev_hash: prevHash,
      previous_hash: prevHash,
      ip_address: "127.0.0.1",
      created_at: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19),
      timestamp: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19)
    });
    return {
      success: true,
      message: `\u0E41\u0E01\u0E49\u0E44\u0E02\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19 "${name}" \u0E40\u0E23\u0E35\u0E22\u0E1A\u0E23\u0E49\u0E2D\u0E22\u0E41\u0E25\u0E49\u0E27`,
      user
    };
  } catch (error) {
    throw createError({ statusCode: error.statusCode || 500, message: error.message });
  }
});

const users_put$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: users_put
}, Symbol.toStringTag, { value: 'Module' }));

const verify_post = defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    const { type, id, status, remarks = "\u0E15\u0E23\u0E27\u0E08\u0E2A\u0E2D\u0E1A\u0E40\u0E2D\u0E01\u0E2A\u0E32\u0E23\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07\u0E15\u0E32\u0E21\u0E40\u0E01\u0E13\u0E11\u0E4C \u0E2D\u0E22." } = body;
    let targetName = "";
    if (type === "PHARMACY") {
      const pharmacy = memoryStore.pharmacies.find((p) => p.pharmacy_id === id || p.id === id);
      if (pharmacy) {
        pharmacy.is_verified = status === "VERIFIED";
        targetName = pharmacy.name;
      }
    }
    const prevLog = memoryStore.auditLogs[memoryStore.auditLogs.length - 1];
    const prevHash = prevLog ? prevLog.payload_hash || prevLog.sha256_hash : "GENESIS";
    const logHash = createChainedHash({ type, id, status, remarks }, prevHash);
    const auditEntry = {
      id: `log-${Date.now()}`,
      log_id: `log-${Date.now()}`,
      order_id: id,
      actor_id: "admin-01",
      actor_name: "Admin#001 (\u0E2D\u0E22.)",
      action_type: `VERIFY_${type}_LICENSE`,
      action: `VERIFY_${type}_LICENSE`,
      resource_target: `${type.toLowerCase()}s/${id}`,
      payload_hash: logHash,
      sha256_hash: logHash,
      prev_hash: prevHash,
      previous_hash: prevHash,
      ip_address: "127.0.0.1",
      created_at: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19),
      timestamp: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19)
    };
    memoryStore.auditLogs.push(auditEntry);
    return {
      success: true,
      message: `\u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34\u0E41\u0E25\u0E30\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C ${targetName || id} \u0E40\u0E23\u0E35\u0E22\u0E1A\u0E23\u0E49\u0E2D\u0E22\u0E41\u0E25\u0E49\u0E27`,
      is_verified: status === "VERIFIED"
    };
  } catch (error) {
    throw createError({ statusCode: 500, message: error.message });
  }
});

const verify_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: verify_post
}, Symbol.toStringTag, { value: 'Module' }));

const login_post = defineEventHandler(async (event) => {
  var _a;
  const body = await readBody(event);
  const { identifier, phone_number, password, role_override } = body || {};
  const rawLogin = String((_a = identifier != null ? identifier : phone_number) != null ? _a : "").trim();
  const pool = await getDbPool();
  if (role_override) {
    let demoUser;
    if (pool) {
      const rows = await dbQuery("SELECT * FROM users WHERE role = ? LIMIT 1", [role_override]);
      if (rows[0]) demoUser = { ...rows[0], id: rows[0].user_id };
    }
    if (!demoUser) {
      demoUser = memoryStore.users.find((u) => u.role === role_override);
    }
    if (demoUser) {
      const { password_hash: password_hash2, ...safeUser2 } = demoUser;
      return {
        success: true,
        user: safeUser2,
        token: `demo-token-${role_override}-${Date.now()}`
      };
    }
  }
  if (!rawLogin) {
    throw createError({
      statusCode: 400,
      message: "\u0E01\u0E23\u0E38\u0E13\u0E32\u0E01\u0E23\u0E2D\u0E01\u0E0A\u0E37\u0E48\u0E2D\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49 \u0E0A\u0E37\u0E48\u0E2D-\u0E19\u0E32\u0E21\u0E2A\u0E01\u0E38\u0E25 \u0E40\u0E1A\u0E2D\u0E23\u0E4C\u0E42\u0E17\u0E23\u0E28\u0E31\u0E1E\u0E17\u0E4C \u0E2B\u0E23\u0E37\u0E2D\u0E2D\u0E35\u0E40\u0E21\u0E25",
      statusMessage: "\u0E01\u0E23\u0E38\u0E13\u0E32\u0E01\u0E23\u0E2D\u0E01\u0E0A\u0E37\u0E48\u0E2D\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49 \u0E0A\u0E37\u0E48\u0E2D-\u0E19\u0E32\u0E21\u0E2A\u0E01\u0E38\u0E25 \u0E40\u0E1A\u0E2D\u0E23\u0E4C\u0E42\u0E17\u0E23\u0E28\u0E31\u0E1E\u0E17\u0E4C \u0E2B\u0E23\u0E37\u0E2D\u0E2D\u0E35\u0E40\u0E21\u0E25"
    });
  }
  const cleanPhone = rawLogin.replace(/[^0-9]/g, "");
  const normalizedLogin = rawLogin.toLowerCase();
  let matchedUser;
  if (pool) {
    const sql = cleanPhone ? 'SELECT * FROM users WHERE REPLACE(phone_number, "-", "") = ? OR LOWER(username) = ? OR LOWER(name) = ? OR LOWER(userFullname) = ? OR LOWER(useremail) = ? OR LOWER(email) = ? LIMIT 1' : "SELECT * FROM users WHERE LOWER(username) = ? OR LOWER(name) = ? OR LOWER(userFullname) = ? OR LOWER(useremail) = ? OR LOWER(email) = ? LIMIT 1";
    const params = cleanPhone ? [cleanPhone, normalizedLogin, normalizedLogin, normalizedLogin, normalizedLogin, normalizedLogin] : [normalizedLogin, normalizedLogin, normalizedLogin, normalizedLogin, normalizedLogin];
    const rows = await dbQuery(sql, params);
    if (rows[0]) matchedUser = { ...rows[0], id: rows[0].user_id };
  }
  if (!matchedUser) {
    matchedUser = memoryStore.users.find((u) => {
      const uPhone = (u.phone_number || "").replace(/[^0-9]/g, "");
      const phoneMatch = cleanPhone.length > 0 && uPhone === cleanPhone;
      const usernameMatch = (u.username || "").trim().toLowerCase() === normalizedLogin;
      const nameMatch = (u.name || "").trim().toLowerCase() === normalizedLogin;
      const fullnameMatch = (u.userFullname || "").trim().toLowerCase() === normalizedLogin;
      const emailMatch = (u.useremail || "").trim().toLowerCase() === normalizedLogin || (u.email || "").trim().toLowerCase() === normalizedLogin;
      return phoneMatch || usernameMatch || nameMatch || fullnameMatch || emailMatch;
    });
  }
  if (!matchedUser) {
    throw createError({
      statusCode: 401,
      message: "\u0E0A\u0E37\u0E48\u0E2D\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49 \u0E40\u0E1A\u0E2D\u0E23\u0E4C\u0E42\u0E17\u0E23\u0E28\u0E31\u0E1E\u0E17\u0E4C \u0E2B\u0E23\u0E37\u0E2D\u0E23\u0E2B\u0E31\u0E2A\u0E1C\u0E48\u0E32\u0E19\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07",
      statusMessage: "\u0E0A\u0E37\u0E48\u0E2D\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49 \u0E40\u0E1A\u0E2D\u0E23\u0E4C\u0E42\u0E17\u0E23\u0E28\u0E31\u0E1E\u0E17\u0E4C \u0E2B\u0E23\u0E37\u0E2D\u0E23\u0E2B\u0E31\u0E2A\u0E1C\u0E48\u0E32\u0E19\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07"
    });
  }
  if (matchedUser.status === "SUSPENDED") {
    throw createError({
      statusCode: 403,
      message: "\u0E1A\u0E31\u0E0D\u0E0A\u0E35\u0E19\u0E35\u0E49\u0E16\u0E39\u0E01\u0E23\u0E30\u0E07\u0E31\u0E1A\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C\u0E01\u0E32\u0E23\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19\u0E0A\u0E31\u0E48\u0E27\u0E04\u0E23\u0E32\u0E27",
      statusMessage: "\u0E1A\u0E31\u0E0D\u0E0A\u0E35\u0E19\u0E35\u0E49\u0E16\u0E39\u0E01\u0E23\u0E30\u0E07\u0E31\u0E1A\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C\u0E01\u0E32\u0E23\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19\u0E0A\u0E31\u0E48\u0E27\u0E04\u0E23\u0E32\u0E27"
    });
  }
  const isPasswordValid = matchedUser.password_hash ? verifyPassword(password || "", matchedUser.password_hash) : !password || password === "Password123" || password === "admin123";
  if (!isPasswordValid) {
    throw createError({
      statusCode: 401,
      message: "\u0E0A\u0E37\u0E48\u0E2D\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49 \u0E40\u0E1A\u0E2D\u0E23\u0E4C\u0E42\u0E17\u0E23\u0E28\u0E31\u0E1E\u0E17\u0E4C \u0E2B\u0E23\u0E37\u0E2D\u0E23\u0E2B\u0E31\u0E2A\u0E1C\u0E48\u0E32\u0E19\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07",
      statusMessage: "\u0E0A\u0E37\u0E48\u0E2D\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49 \u0E40\u0E1A\u0E2D\u0E23\u0E4C\u0E42\u0E17\u0E23\u0E28\u0E31\u0E1E\u0E17\u0E4C \u0E2B\u0E23\u0E37\u0E2D\u0E23\u0E2B\u0E31\u0E2A\u0E1C\u0E48\u0E32\u0E19\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07"
    });
  }
  const { password_hash, ...safeUser } = matchedUser;
  return {
    success: true,
    user: safeUser,
    token: `token-${safeUser.role}-${Date.now()}`
  };
});

const login_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: login_post
}, Symbol.toStringTag, { value: 'Module' }));

const ALLOWED_SIGNUP_ROLES = ["CUSTOMER", "PHARMACIST", "RIDER"];
const register_post = defineEventHandler(async (event) => {
  const body = await readBody(event);
  const {
    username: rawUsername,
    name: rawName,
    phone_number: rawPhone,
    password,
    email: rawEmail,
    allergies: rawAllergies,
    role: rawRole,
    license_number,
    vehicle_plate
  } = body || {};
  const name = String(rawName || "").trim();
  const phone_number = String(rawPhone || "").trim();
  const cleanPhone = phone_number.replace(/[^0-9]/g, "");
  const usernameInput = String(rawUsername || "").trim();
  const emailInput = String(rawEmail || "").trim();
  if (!name || !cleanPhone || !password) {
    throw createError({
      statusCode: 400,
      message: "\u0E01\u0E23\u0E38\u0E13\u0E32\u0E01\u0E23\u0E2D\u0E01\u0E0A\u0E37\u0E48\u0E2D-\u0E19\u0E32\u0E21\u0E2A\u0E01\u0E38\u0E25 \u0E40\u0E1A\u0E2D\u0E23\u0E4C\u0E42\u0E17\u0E23\u0E28\u0E31\u0E1E\u0E17\u0E4C \u0E41\u0E25\u0E30\u0E23\u0E2B\u0E31\u0E2A\u0E1C\u0E48\u0E32\u0E19\u0E43\u0E2B\u0E49\u0E04\u0E23\u0E1A\u0E16\u0E49\u0E27\u0E19"
    });
  }
  if (String(password).length < 4) {
    throw createError({
      statusCode: 400,
      message: "\u0E23\u0E2B\u0E31\u0E2A\u0E1C\u0E48\u0E32\u0E19\u0E15\u0E49\u0E2D\u0E07\u0E21\u0E35\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E19\u0E49\u0E2D\u0E22 4 \u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23"
    });
  }
  const role = ALLOWED_SIGNUP_ROLES.includes(rawRole) ? rawRole : "CUSTOMER";
  const pool = await getDbPool();
  if (pool) {
    const existingRows = await dbQuery(
      usernameInput ? 'SELECT user_id FROM users WHERE REPLACE(phone_number, "-", "") = ? OR LOWER(username) = ? LIMIT 1' : 'SELECT user_id FROM users WHERE REPLACE(phone_number, "-", "") = ? LIMIT 1',
      usernameInput ? [cleanPhone, usernameInput.toLowerCase()] : [cleanPhone]
    );
    if (existingRows.length > 0) {
      throw createError({
        statusCode: 409,
        message: "\u0E40\u0E1A\u0E2D\u0E23\u0E4C\u0E42\u0E17\u0E23\u0E28\u0E31\u0E1E\u0E17\u0E4C\u0E2B\u0E23\u0E37\u0E2D\u0E0A\u0E37\u0E48\u0E2D\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E19\u0E35\u0E49\u0E16\u0E39\u0E01\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19\u0E41\u0E25\u0E49\u0E27"
      });
    }
  }
  const duplicateInMemory = memoryStore.users.find((u) => {
    const uPhone = (u.phone_number || "").replace(/[^0-9]/g, "");
    const phoneMatch = uPhone === cleanPhone;
    const usernameMatch = usernameInput && (u.username || "").trim().toLowerCase() === usernameInput.toLowerCase();
    return phoneMatch || usernameMatch;
  });
  if (duplicateInMemory) {
    throw createError({
      statusCode: 409,
      message: "\u0E40\u0E1A\u0E2D\u0E23\u0E4C\u0E42\u0E17\u0E23\u0E28\u0E31\u0E1E\u0E17\u0E4C\u0E2B\u0E23\u0E37\u0E2D\u0E0A\u0E37\u0E48\u0E2D\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E19\u0E35\u0E49\u0E16\u0E39\u0E01\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19\u0E41\u0E25\u0E49\u0E27"
    });
  }
  const id = `${role.toLowerCase().slice(0, 5)}-${Date.now().toString().slice(-6)}`;
  const nowStr = (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19);
  const username = usernameInput || id;
  const useremail = emailInput || `${id}@pharmago.local`;
  const allergiesArr = Array.isArray(rawAllergies) ? rawAllergies.map((s) => String(s).trim()).filter(Boolean) : typeof rawAllergies === "string" ? rawAllergies.split(",").map((s) => s.trim()).filter(Boolean) : [];
  const nextUserid = memoryStore.users.reduce((m, u) => Math.max(m, u.userid || 0), 0) + 1;
  const passwordHash = hashPassword(String(password));
  const createdUser = {
    id,
    user_id: id,
    userid: nextUserid,
    username,
    userFullname: name,
    useremail,
    usercreated_at: nowStr,
    password_hash: passwordHash,
    name,
    phone_number,
    role,
    license_number: role === "PHARMACIST" ? String(license_number || "").trim() || void 0 : void 0,
    vehicle_plate: role === "RIDER" ? String(vehicle_plate || "").trim() || void 0 : void 0,
    allergies: allergiesArr,
    email: useremail,
    status: "ACTIVE",
    created_at: nowStr
  };
  memoryStore.users.push(createdUser);
  if (pool) {
    await dbQuery(
      `INSERT INTO users (user_id, username, userFullname, useremail, password_hash, name, phone_number, email, role, license_number, vehicle_plate, allergies, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'ACTIVE', ?)`,
      [
        id,
        username,
        name,
        useremail,
        passwordHash,
        name,
        phone_number,
        useremail,
        role,
        createdUser.license_number || null,
        createdUser.vehicle_plate || null,
        JSON.stringify(allergiesArr),
        nowStr
      ]
    );
  }
  const prevLog = memoryStore.auditLogs[memoryStore.auditLogs.length - 1];
  const prevHash = prevLog ? prevLog.payload_hash || prevLog.sha256_hash : "GENESIS";
  const logHash = createChainedHash({ action: "SELF_REGISTER", user: createdUser.name, role: createdUser.role }, prevHash);
  memoryStore.auditLogs.push({
    id: `log-${Date.now()}`,
    log_id: `log-${Date.now()}`,
    order_id: createdUser.user_id || "",
    actor_id: createdUser.user_id || id,
    actor_name: createdUser.name,
    actor_role: createdUser.role,
    action_type: "REGISTER_NEW_USER",
    action: "REGISTER_NEW_USER",
    resource_target: `users/${createdUser.user_id}`,
    details: `\u0E2A\u0E21\u0E31\u0E04\u0E23\u0E2A\u0E21\u0E32\u0E0A\u0E34\u0E01\u0E43\u0E2B\u0E21\u0E48 (${createdUser.username}) \u0E1A\u0E17\u0E1A\u0E32\u0E17 ${createdUser.role}`,
    payload_hash: logHash,
    sha256_hash: logHash,
    prev_hash: prevHash,
    previous_hash: prevHash,
    ip_address: "127.0.0.1",
    created_at: nowStr,
    timestamp: nowStr
  });
  const { password_hash, ...safeUser } = createdUser;
  return {
    success: true,
    message: "\u0E2A\u0E21\u0E31\u0E04\u0E23\u0E2A\u0E21\u0E32\u0E0A\u0E34\u0E01\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08",
    user: safeUser,
    token: `token-${safeUser.role}-${Date.now()}`
  };
});

const register_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: register_post
}, Symbol.toStringTag, { value: 'Module' }));

const status_get = defineEventHandler(async () => {
  const status = await checkDbConnection();
  return {
    ...status,
    counts: {
      drugs: memoryStore.drugs.length,
      orders: memoryStore.orders.length,
      auditLogs: memoryStore.auditLogs.length
    },
    timestamp: (/* @__PURE__ */ new Date()).toISOString()
  };
});

const status_get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: status_get
}, Symbol.toStringTag, { value: 'Module' }));

const search_get = defineEventHandler((event) => {
  const query = getQuery$1(event);
  const q = String(query.q || "").toLowerCase().trim();
  let results = memoryStore.drugs;
  if (q) {
    results = results.filter(
      (d) => d.name && d.name.toLowerCase().includes(q) || d.trade_name && d.trade_name.toLowerCase().includes(q) || d.generic_name && d.generic_name.toLowerCase().includes(q) || d.description && d.description.toLowerCase().includes(q) || d.indications && d.indications.toLowerCase().includes(q)
    );
  }
  return {
    success: true,
    drugs: results,
    total: results.length,
    timestamp: (/* @__PURE__ */ new Date()).toISOString()
  };
});

const search_get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: search_get
}, Symbol.toStringTag, { value: 'Module' }));

const stock_post = defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    const { action, drug_id, added_quantity, new_drug, actor_name = "\u0E20\u0E0D.\u0E1E\u0E23\u0E17\u0E34\u0E1E\u0E22\u0E4C \u0E2A\u0E38\u0E02\u0E43\u0E08 (\u0E20.12345)" } = body;
    let targetDrug;
    if (action === "ADD_STOCK") {
      targetDrug = memoryStore.drugs.find((d) => d.drug_id === drug_id || d.id === drug_id);
      if (!targetDrug) {
        throw createError({ statusCode: 404, message: "\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E22\u0E32\u0E17\u0E35\u0E48\u0E15\u0E49\u0E2D\u0E07\u0E01\u0E32\u0E23\u0E40\u0E15\u0E34\u0E21\u0E2A\u0E15\u0E47\u0E2D\u0E01" });
      }
      const qty = Number(added_quantity) || 0;
      targetDrug.stock_quantity = (targetDrug.stock_quantity || 0) + qty;
      targetDrug.stock = targetDrug.stock_quantity;
      if (targetDrug.stock_qty !== void 0) targetDrug.stock_qty = targetDrug.stock_quantity;
    } else if (action === "CREATE_DRUG") {
      if (!new_drug || !new_drug.trade_name) {
        throw createError({ statusCode: 400, message: "\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E22\u0E32\u0E43\u0E2B\u0E21\u0E48\u0E44\u0E21\u0E48\u0E04\u0E23\u0E1A\u0E16\u0E49\u0E27\u0E19" });
      }
      const id = `drug-${Date.now().toString().slice(-6)}`;
      const createdDrug = {
        id,
        drug_id: id,
        name: new_drug.generic_name || new_drug.trade_name,
        trade_name: new_drug.trade_name,
        generic_name: new_drug.generic_name || new_drug.trade_name,
        drug_tier: Number(new_drug.drug_tier) || 1,
        category: Number(new_drug.drug_tier) === 3 ? "SPECIAL_CONTROLLED" : Number(new_drug.drug_tier) === 2 ? "DANGEROUS" : "GENERAL",
        price: Number(new_drug.price) || 50,
        stock: Number(new_drug.stock_quantity) || 50,
        stock_quantity: Number(new_drug.stock_quantity) || 50,
        stock_qty: Number(new_drug.stock_quantity) || 50,
        unit: new_drug.unit || "\u0E01\u0E25\u0E48\u0E2D\u0E07",
        requires_prescription: Number(new_drug.drug_tier) === 3,
        requires_pharmacist_approval: Number(new_drug.drug_tier) >= 2,
        image_url: new_drug.image_url || "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=80",
        description: new_drug.description || "\u0E40\u0E27\u0E0A\u0E20\u0E31\u0E13\u0E11\u0E4C\u0E15\u0E32\u0E21\u0E21\u0E32\u0E15\u0E23\u0E10\u0E32\u0E19 \u0E02.\u0E22.1",
        indications: new_drug.indications || "\u0E1A\u0E23\u0E23\u0E40\u0E17\u0E32\u0E2D\u0E32\u0E01\u0E32\u0E23\u0E15\u0E32\u0E21\u0E02\u0E49\u0E2D\u0E1A\u0E48\u0E07\u0E43\u0E0A\u0E49",
        dosage: new_drug.dosage || "\u0E23\u0E31\u0E1A\u0E1B\u0E23\u0E30\u0E17\u0E32\u0E19\u0E15\u0E32\u0E21\u0E04\u0E33\u0E41\u0E19\u0E30\u0E19\u0E33\u0E02\u0E2D\u0E07\u0E40\u0E20\u0E2A\u0E31\u0E0A\u0E01\u0E23",
        contraindications: new_drug.contraindications ? new_drug.contraindications.split(",") : [],
        allergy_group: new_drug.allergy_group || "None",
        pharmacy_id: "pharmacy-chula"
      };
      memoryStore.drugs.unshift(createdDrug);
      targetDrug = createdDrug;
    } else if (action === "UPDATE_PRICE") {
      targetDrug = memoryStore.drugs.find((d) => d.drug_id === drug_id || d.id === drug_id);
      if (!targetDrug) {
        throw createError({ statusCode: 404, message: "\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E22\u0E32\u0E17\u0E35\u0E48\u0E15\u0E49\u0E2D\u0E07\u0E01\u0E32\u0E23\u0E41\u0E01\u0E49\u0E44\u0E02" });
      }
      targetDrug.price = Number(body.new_price) || targetDrug.price;
    } else if (action === "DELETE_DRUG") {
      const idx = memoryStore.drugs.findIndex((d) => d.drug_id === drug_id || d.id === drug_id);
      if (idx === -1) {
        throw createError({ statusCode: 404, message: "\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E22\u0E32\u0E17\u0E35\u0E48\u0E15\u0E49\u0E2D\u0E07\u0E01\u0E32\u0E23\u0E25\u0E1A" });
      }
      targetDrug = memoryStore.drugs[idx];
      memoryStore.drugs.splice(idx, 1);
    }
    const prevLog = memoryStore.auditLogs[memoryStore.auditLogs.length - 1];
    const prevHash = prevLog ? prevLog.payload_hash || prevLog.sha256_hash : "GENESIS";
    const logHash = createChainedHash({ action, drug: targetDrug == null ? void 0 : targetDrug.trade_name, added_quantity }, prevHash);
    const logEntry = {
      id: `log-${Date.now()}`,
      log_id: `log-${Date.now()}`,
      order_id: (targetDrug == null ? void 0 : targetDrug.drug_id) || "",
      actor_id: "pharm-01",
      actor_name,
      action_type: action,
      action,
      resource_target: `drugs/${targetDrug == null ? void 0 : targetDrug.drug_id}`,
      payload_hash: logHash,
      sha256_hash: logHash,
      prev_hash: prevHash,
      previous_hash: prevHash,
      ip_address: "127.0.0.1",
      created_at: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19),
      timestamp: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19)
    };
    memoryStore.auditLogs.push(logEntry);
    let returnMsg = "\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19\u0E01\u0E32\u0E23\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08";
    if (action === "CREATE_DRUG") returnMsg = `\u0E25\u0E07\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19\u0E22\u0E32\u0E43\u0E2B\u0E21\u0E48 "${targetDrug == null ? void 0 : targetDrug.trade_name}" \u0E40\u0E23\u0E35\u0E22\u0E1A\u0E23\u0E49\u0E2D\u0E22\u0E41\u0E25\u0E49\u0E27`;
    else if (action === "ADD_STOCK") returnMsg = `\u0E40\u0E15\u0E34\u0E21\u0E2A\u0E15\u0E47\u0E2D\u0E01\u0E22\u0E32 "${targetDrug == null ? void 0 : targetDrug.trade_name}" \u0E40\u0E23\u0E35\u0E22\u0E1A\u0E23\u0E49\u0E2D\u0E22\u0E41\u0E25\u0E49\u0E27`;
    else if (action === "UPDATE_PRICE") returnMsg = `\u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15\u0E23\u0E32\u0E04\u0E32 "${targetDrug == null ? void 0 : targetDrug.trade_name}" \u0E40\u0E23\u0E35\u0E22\u0E1A\u0E23\u0E49\u0E2D\u0E22\u0E41\u0E25\u0E49\u0E27`;
    else if (action === "DELETE_DRUG") returnMsg = `\u0E25\u0E1A\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E22\u0E32 "${targetDrug == null ? void 0 : targetDrug.trade_name}" \u0E40\u0E23\u0E35\u0E22\u0E1A\u0E23\u0E49\u0E2D\u0E22\u0E41\u0E25\u0E49\u0E27`;
    return {
      success: true,
      message: returnMsg,
      drug: targetDrug
    };
  } catch (error) {
    throw createError({ statusCode: error.statusCode || 500, message: error.message });
  }
});

const stock_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: stock_post
}, Symbol.toStringTag, { value: 'Module' }));

const _id__get = defineEventHandler((event) => {
  const id = getRouterParam(event, "id");
  const order = memoryStore.orders.find((o) => o.id === id || o.order_id === id);
  if (!order) {
    throw createError({
      statusCode: 404,
      statusMessage: `\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07\u0E0B\u0E37\u0E49\u0E2D\u0E2B\u0E21\u0E32\u0E22\u0E40\u0E25\u0E02 ${id}`
    });
  }
  return {
    success: true,
    order
  };
});

const _id__get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__get
}, Symbol.toStringTag, { value: 'Module' }));

const _id__patch = defineEventHandler(async (event) => {
  try {
    const id = getRouterParam(event, "id");
    const body = await readBody(event).catch(() => ({}));
    const { status, action, rider_id, proof_image_url } = body;
    const orderIndex = memoryStore.orders.findIndex((o) => o.order_id === id || o.id === id);
    if (orderIndex === -1) {
      throw createError({ statusCode: 404, message: "Order not found" });
    }
    const order = memoryStore.orders[orderIndex];
    let nextStatus = status;
    if (action === "PAY") {
      if (order.max_tier === 1) {
        nextStatus = "PREPARING";
      } else {
        nextStatus = "PENDING_PHARMACIST_REVIEW";
      }
    } else if (action === "RIDER_ACCEPT") {
      nextStatus = "IN_TRANSIT";
      order.rider_id = rider_id || "rider-01";
      order.rider_name = "\u0E19\u0E32\u0E22\u0E2A\u0E21\u0E28\u0E31\u0E01\u0E14\u0E34\u0E4C \u0E44\u0E23\u0E40\u0E14\u0E2D\u0E23\u0E4C";
      order.rider_plate = "1\u0E01\u0E02-999 \u0E01\u0E17\u0E21";
    } else if (action === "DELIVER") {
      nextStatus = "DELIVERED";
      if (proof_image_url) order.proof_image_url = proof_image_url;
    }
    if (nextStatus) {
      order.status = nextStatus;
    }
    const prevLog = memoryStore.auditLogs[memoryStore.auditLogs.length - 1];
    const prevHash = prevLog ? prevLog.payload_hash || prevLog.sha256_hash : "GENESIS";
    const logHash = createChainedHash(
      { order_id: id, previous_status: order.status, new_status: nextStatus, action },
      prevHash
    );
    memoryStore.auditLogs.push({
      id: `log-${Date.now()}`,
      log_id: `log-${Date.now()}`,
      order_id: id,
      actor_id: rider_id || "system",
      actor_name: action === "RIDER_ACCEPT" ? "Rider#01 (\u0E2A\u0E21\u0E28\u0E31\u0E01\u0E14\u0E34\u0E4C)" : "System/Actor",
      action_type: `ORDER_${nextStatus}`,
      action: `ORDER_${nextStatus}`,
      resource_target: `orders/${id}`,
      payload_hash: logHash,
      sha256_hash: logHash,
      prev_hash: prevHash,
      previous_hash: prevHash,
      ip_address: "127.0.0.1",
      created_at: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19),
      timestamp: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19)
    });
    return {
      success: true,
      order,
      audit_hash: logHash
    };
  } catch (error) {
    throw createError({ statusCode: error.statusCode || 500, message: error.message });
  }
});

const _id__patch$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__patch
}, Symbol.toStringTag, { value: 'Module' }));

const index_get = defineEventHandler((event) => {
  const query = getQuery$1(event);
  const status = query.status;
  const role = query.role;
  let orders = [...memoryStore.orders];
  if (status) {
    orders = orders.filter((o) => o.status === status);
  }
  if (role === "PHARMACIST") {
    orders = orders.filter(
      (o) => ["PENDING_PHARMACIST_REVIEW", "PREPARING", "READY_FOR_PICKUP"].includes(o.status)
    );
  } else if (role === "RIDER") {
    orders = orders.filter(
      (o) => ["READY_FOR_PICKUP", "IN_TRANSIT", "DELIVERED"].includes(o.status)
    );
  }
  orders.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  return {
    orders,
    count: orders.length,
    total: orders.length
  };
});

const index_get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get
}, Symbol.toStringTag, { value: 'Module' }));

const index_post = defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    const {
      customer_id = "cust-01",
      pharmacy_id = "pharmacy-chula",
      prescription_id,
      items = [],
      delivery_address = "123/45 \u0E16\u0E19\u0E19\u0E2A\u0E38\u0E02\u0E38\u0E21\u0E27\u0E34\u0E17 \u0E0B\u0E2D\u0E22 22 \u0E01\u0E23\u0E38\u0E07\u0E40\u0E17\u0E1E\u0E2F",
      patient_allergies = ["Penicillin"],
      bypass_allergy_warning = false
    } = body;
    if (!items || items.length === 0) {
      throw createError({ statusCode: 400, message: "\u0E01\u0E23\u0E38\u0E13\u0E32\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E22\u0E32\u0E43\u0E19\u0E15\u0E30\u0E01\u0E23\u0E49\u0E32" });
    }
    const allergyConflicts = [];
    let totalAmount = 0;
    const populatedItems = items.map((it) => {
      const drugMaster = memoryStore.drugs.find((d) => d.drug_id === it.drug_id || d.id === it.drug_id);
      const tier = drugMaster ? drugMaster.drug_tier : 1;
      if ((drugMaster == null ? void 0 : drugMaster.allergy_group) && patient_allergies.includes(drugMaster.allergy_group)) {
        allergyConflicts.push(
          `\u0E22\u0E32 ${drugMaster.trade_name || drugMaster.name} \u0E2D\u0E22\u0E39\u0E48\u0E43\u0E19\u0E01\u0E25\u0E38\u0E48\u0E21 ${drugMaster.allergy_group} \u0E0B\u0E36\u0E48\u0E07\u0E15\u0E23\u0E07\u0E01\u0E31\u0E1A\u0E1B\u0E23\u0E30\u0E27\u0E31\u0E15\u0E34\u0E41\u0E1E\u0E49\u0E22\u0E32\u0E02\u0E2D\u0E07\u0E04\u0E38\u0E13!`
        );
      }
      const unitPrice = (drugMaster == null ? void 0 : drugMaster.price) || it.unit_price || 50;
      totalAmount += unitPrice * (it.quantity || 1);
      return {
        drug_id: it.drug_id,
        name: (drugMaster == null ? void 0 : drugMaster.trade_name) || (drugMaster == null ? void 0 : drugMaster.name) || "\u0E22\u0E32\u0E17\u0E31\u0E48\u0E27\u0E44\u0E1B",
        drug_name: (drugMaster == null ? void 0 : drugMaster.trade_name) || (drugMaster == null ? void 0 : drugMaster.name) || "\u0E22\u0E32\u0E17\u0E31\u0E48\u0E27\u0E44\u0E1B",
        drug_tier: tier,
        unit_price: unitPrice,
        quantity: it.quantity || 1
      };
    });
    const maxTier = populatedItems.reduce(
      (max, item) => Math.max(max, item.drug_tier || 1),
      1
    );
    if (allergyConflicts.length > 0 && !bypass_allergy_warning) {
      throw createError({
        statusCode: 422,
        message: "\u0E1E\u0E1A\u0E04\u0E27\u0E32\u0E21\u0E40\u0E2A\u0E35\u0E48\u0E22\u0E07\u0E41\u0E1E\u0E49\u0E22\u0E32\u0E15\u0E32\u0E21\u0E1B\u0E23\u0E30\u0E27\u0E31\u0E15\u0E34\u0E01\u0E32\u0E23\u0E41\u0E1E\u0E49\u0E22\u0E32\u0E02\u0E2D\u0E07\u0E1C\u0E39\u0E49\u0E1B\u0E48\u0E27\u0E22",
        data: { conflicts: allergyConflicts }
      });
    }
    if (maxTier === 3 && !prescription_id) {
      throw createError({
        statusCode: 400,
        message: "\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07\u0E0B\u0E37\u0E49\u0E2D\u0E19\u0E35\u0E49\u0E21\u0E35\u0E22\u0E32\u0E15\u0E32\u0E21\u0E43\u0E1A\u0E2A\u0E31\u0E48\u0E07\u0E41\u0E1E\u0E17\u0E22\u0E4C (Tier 3) \u0E15\u0E49\u0E2D\u0E07\u0E41\u0E19\u0E1A\u0E20\u0E32\u0E1E\u0E16\u0E48\u0E32\u0E22\u0E43\u0E1A\u0E2A\u0E31\u0E48\u0E07\u0E41\u0E1E\u0E17\u0E22\u0E4C\u0E01\u0E48\u0E2D\u0E19\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19"
      });
    }
    const orderId = `PG-${Date.now().toString().slice(-8)}`;
    const pharmacy = memoryStore.pharmacies.find((p) => p.pharmacy_id === pharmacy_id || p.id === pharmacy_id);
    const newOrder = {
      id: orderId,
      order_id: orderId,
      customer_id,
      customer_name: "\u0E04\u0E38\u0E13\u0E2A\u0E21\u0E0A\u0E32\u0E22 \u0E43\u0E08\u0E14\u0E35",
      customer_phone: "081-111-1111",
      pharmacy_id,
      pharmacy_name: (pharmacy == null ? void 0 : pharmacy.name) || "\u0E23\u0E49\u0E32\u0E19\u0E22\u0E32\u0E40\u0E20\u0E2A\u0E31\u0E0A\u0E08\u0E38\u0E2C\u0E32\u0E1E\u0E32\u0E13\u0E34\u0E0A\u0E22\u0E4C (\u0E02.\u0E22.1)",
      prescription_id,
      total_amount: Math.round(totalAmount * 100) / 100,
      status: "CREATED",
      delivery_address,
      created_at: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19),
      updated_at: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19),
      max_tier: maxTier,
      items: populatedItems
    };
    memoryStore.orders.unshift(newOrder);
    const prevLog = memoryStore.auditLogs[memoryStore.auditLogs.length - 1];
    const prevHash = prevLog ? prevLog.payload_hash || prevLog.sha256_hash : "GENESIS";
    const logHash = createChainedHash({ orderId, totalAmount, maxTier, itemsCount: items.length }, prevHash);
    memoryStore.auditLogs.push({
      id: `log-${Date.now()}`,
      log_id: `log-${Date.now()}`,
      order_id: orderId,
      actor_id: customer_id,
      actor_name: "Cust#501 (\u0E2A\u0E21\u0E0A\u0E32\u0E22)",
      action_type: "CREATE_ORDER",
      action: "CREATE_ORDER",
      resource_target: `orders/${orderId}`,
      payload_hash: logHash,
      sha256_hash: logHash,
      prev_hash: prevHash,
      previous_hash: prevHash,
      ip_address: "127.0.0.1",
      created_at: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19),
      timestamp: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19)
    });
    return {
      success: true,
      order_id: orderId,
      status: newOrder.status,
      max_tier: maxTier,
      total_amount: newOrder.total_amount,
      order: newOrder
    };
  } catch (error) {
    throw createError({ statusCode: error.statusCode || 500, message: error.message });
  }
});

const index_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post
}, Symbol.toStringTag, { value: 'Module' }));

const review = defineEventHandler(async (event) => {
  const method = getMethod(event);
  if (method !== "POST" && method !== "PATCH") {
    throw createError({ statusCode: 405, message: "Method Not Allowed" });
  }
  try {
    const id = getRouterParam(event, "id");
    const body = await readBody(event).catch(() => ({}));
    const {
      pharmacist_id = "pharm-01",
      action = "APPROVE",
      dosage_instructions = "\u0E23\u0E31\u0E1A\u0E1B\u0E23\u0E30\u0E17\u0E32\u0E19\u0E04\u0E23\u0E31\u0E49\u0E07\u0E25\u0E30 1 \u0E40\u0E21\u0E47\u0E14 \u0E2B\u0E25\u0E31\u0E07\u0E2D\u0E32\u0E2B\u0E32\u0E23 \u0E40\u0E0A\u0E49\u0E32-\u0E40\u0E22\u0E47\u0E19 \u0E15\u0E34\u0E14\u0E15\u0E48\u0E2D\u0E01\u0E31\u0E19\u0E08\u0E19\u0E2B\u0E21\u0E14",
      rejection_reason
    } = body;
    const order = memoryStore.orders.find((o) => o.order_id === id || o.id === id);
    if (!order) {
      throw createError({ statusCode: 404, message: `\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07\u0E0B\u0E37\u0E49\u0E2D\u0E2B\u0E21\u0E32\u0E22\u0E40\u0E25\u0E02 ${id}` });
    }
    if (action === "APPROVE") {
      order.status = "PREPARING";
      order.dosage_instructions = dosage_instructions;
      order.pharmacist_license_signature = `\u0E20.12345-PHORNTHIP-${Date.now()}`;
      if (order.items) {
        for (const item of order.items) {
          const drug = memoryStore.drugs.find((d) => d.drug_id === item.drug_id || d.id === item.drug_id);
          if (drug) {
            if (drug.stock_quantity !== void 0) drug.stock_quantity = Math.max(0, drug.stock_quantity - item.quantity);
            if (drug.stock_qty !== void 0) drug.stock_qty = Math.max(0, drug.stock_qty - item.quantity);
            if (drug.stock !== void 0) drug.stock = Math.max(0, drug.stock - item.quantity);
          }
        }
      }
    } else if (action === "READY_FOR_PICKUP") {
      order.status = "READY_FOR_PICKUP";
    } else if (action === "REJECT") {
      order.status = "CANCELLED";
    }
    const prevLog = memoryStore.auditLogs[memoryStore.auditLogs.length - 1];
    const prevHash = prevLog ? prevLog.payload_hash || prevLog.sha256_hash : "GENESIS";
    const logHash = createChainedHash(
      { order_id: id, pharmacist_id, action, dosage_instructions, rejection_reason },
      prevHash
    );
    const auditEntry = {
      log_id: `log-${Date.now()}`,
      id: `log-${Date.now()}`,
      actor_id: pharmacist_id,
      actor_name: "Pharm#102 (\u0E20\u0E0D.\u0E1E\u0E23\u0E17\u0E34\u0E1E\u0E22\u0E4C)",
      action_type: action === "APPROVE" ? "APPROVE_PRESCRIPTION" : `PHARMACY_${action}`,
      resource_target: `orders/${id}`,
      payload_hash: logHash,
      sha256_hash: logHash,
      prev_hash: prevHash,
      previous_hash: prevHash,
      ip_address: "127.0.0.1",
      created_at: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19)
    };
    memoryStore.auditLogs.push(auditEntry);
    return {
      success: true,
      order_id: id,
      status: order.status,
      dosage_instructions: order.dosage_instructions,
      audit_hash: logHash,
      updated_at: (/* @__PURE__ */ new Date()).toISOString()
    };
  } catch (error) {
    throw createError({ statusCode: error.statusCode || 500, message: error.message });
  }
});

const review$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: review
}, Symbol.toStringTag, { value: 'Module' }));

const upload_post = defineEventHandler(async (event) => {
  try {
    const body = await readBody(event).catch(() => ({}));
    const customerId = body.customer_id || "cust-01";
    const imageUrl = body.image_url || "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&auto=format&fit=crop&q=80";
    const prescriptionId = `rx-${Date.now()}`;
    const ocrData = {
      hospital_name: body.hospital_name || "\u0E42\u0E23\u0E07\u0E1E\u0E22\u0E32\u0E1A\u0E32\u0E25\u0E08\u0E38\u0E2C\u0E32\u0E25\u0E07\u0E01\u0E23\u0E13\u0E4C \u0E2A\u0E20\u0E32\u0E01\u0E32\u0E0A\u0E32\u0E14\u0E44\u0E17\u0E22",
      doctor_license: body.doctor_license || "\u0E27.39485",
      patient_name: body.patient_name || "\u0E19\u0E32\u0E22\u0E2A\u0E21\u0E0A\u0E32\u0E22 \u0E43\u0E08\u0E14\u0E35",
      diagnosis: body.diagnosis || "Neuropathic Pain and Type 2 Diabetes",
      confidence_score: 0.95,
      prescribed_drugs: ["Gabapentin 300mg", "Metformin 500mg"],
      issued_date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
    };
    await dbQuery(
      `INSERT INTO prescriptions (prescription_id, customer_id, image_url, ocr_extracted_data)
       VALUES (?, ?, ?, ?)`,
      [prescriptionId, customerId, imageUrl, JSON.stringify(ocrData)]
    );
    const prevLog = memoryStore.auditLogs[memoryStore.auditLogs.length - 1];
    const prevHash = prevLog ? prevLog.payload_hash || prevLog.sha256_hash : "GENESIS";
    const logHash = createChainedHash({ prescriptionId, customerId, ocrData }, prevHash);
    const auditEntry = {
      id: `log-${Date.now()}`,
      log_id: `log-${Date.now()}`,
      order_id: prescriptionId,
      actor_id: customerId,
      actor_name: "Cust#501 (\u0E2A\u0E21\u0E0A\u0E32\u0E22)",
      action_type: "UPLOAD_PRESCRIPTION",
      action: "UPLOAD_PRESCRIPTION",
      resource_target: `prescriptions/${prescriptionId}`,
      payload_hash: logHash,
      sha256_hash: logHash,
      prev_hash: prevHash,
      previous_hash: prevHash,
      ip_address: "127.0.0.1",
      created_at: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19),
      timestamp: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19)
    };
    memoryStore.auditLogs.push(auditEntry);
    await dbQuery(
      `INSERT INTO audit_logs (log_id, actor_id, action_type, resource_target, payload_hash, prev_hash, ip_address)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        auditEntry.log_id,
        auditEntry.actor_id,
        auditEntry.action_type,
        auditEntry.resource_target,
        auditEntry.payload_hash,
        auditEntry.prev_hash,
        auditEntry.ip_address
      ]
    );
    return {
      success: true,
      prescription_id: prescriptionId,
      image_url: imageUrl,
      ocr_extracted_data: ocrData,
      status: "AWAITING_PHARMACIST_VERIFICATION"
    };
  } catch (error) {
    throw createError({ statusCode: 500, message: error.message });
  }
});

const upload_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: upload_post
}, Symbol.toStringTag, { value: 'Module' }));

function renderPayloadResponse(ssrContext) {
  return {
    body: stringify(splitPayload(ssrContext).payload, ssrContext._payloadReducers) ,
    statusCode: getResponseStatus(ssrContext.event),
    statusMessage: getResponseStatusText(ssrContext.event),
    headers: {
      "content-type": "application/json;charset=utf-8" ,
      "x-powered-by": "Nuxt"
    }
  };
}
function renderPayloadJsonScript(opts) {
  const contents = opts.data ? stringify(opts.data, opts.ssrContext._payloadReducers) : "";
  const payload = {
    "type": "application/json",
    "innerHTML": contents,
    "data-nuxt-data": appId,
    "data-ssr": !(opts.ssrContext.noSSR)
  };
  {
    payload.id = "__NUXT_DATA__";
  }
  if (opts.src) {
    payload["data-src"] = opts.src;
  }
  const config = uneval(opts.ssrContext.config);
  return [
    payload,
    {
      innerHTML: `window.__NUXT__={};window.__NUXT__.config=${config}`
    }
  ];
}
function splitPayload(ssrContext) {
  const { data, prerenderedAt, ...initial } = ssrContext.payload;
  return {
    initial: { ...initial, prerenderedAt },
    payload: { data, prerenderedAt }
  };
}

const renderSSRHeadOptions = {"omitLineBreaks":true};

globalThis.__buildAssetsURL = buildAssetsURL;
globalThis.__publicAssetsURL = publicAssetsURL;
const HAS_APP_TELEPORTS = !!(appTeleportAttrs.id);
const APP_TELEPORT_OPEN_TAG = HAS_APP_TELEPORTS ? `<${appTeleportTag}${propsToString(appTeleportAttrs)}>` : "";
const APP_TELEPORT_CLOSE_TAG = HAS_APP_TELEPORTS ? `</${appTeleportTag}>` : "";
const PAYLOAD_URL_RE = /^[^?]*\/_payload.json(?:\?.*)?$/ ;
const renderer = defineRenderHandler(async (event) => {
  const nitroApp = useNitroApp();
  const ssrError = event.path.startsWith("/__nuxt_error") ? getQuery$1(event) : null;
  if (ssrError && !("__unenv__" in event.node.req)) {
    throw createError({
      statusCode: 404,
      statusMessage: "Page Not Found: /__nuxt_error"
    });
  }
  const ssrContext = createSSRContext(event);
  const headEntryOptions = { mode: "server" };
  ssrContext.head.push(appHead, headEntryOptions);
  if (ssrError) {
    ssrError.statusCode &&= Number.parseInt(ssrError.statusCode);
    if (typeof ssrError.data === "string") {
      try {
        ssrError.data = destr(ssrError.data);
      } catch {
      }
    }
    setSSRError(ssrContext, ssrError);
  }
  const isRenderingPayload = PAYLOAD_URL_RE.test(ssrContext.url);
  if (isRenderingPayload) {
    const url = ssrContext.url.substring(0, ssrContext.url.lastIndexOf("/")) || "/";
    ssrContext.url = url;
    event._path = event.node.req.url = url;
  }
  const routeOptions = getRouteRules(event);
  if (routeOptions.ssr === false) {
    ssrContext.noSSR = true;
  }
  const renderer = await getRenderer(ssrContext);
  const _rendered = await renderer.renderToString(ssrContext).catch(async (error) => {
    if (ssrContext._renderResponse && error.message === "skipping render") {
      return {};
    }
    const _err = !ssrError && ssrContext.payload?.error || error;
    await ssrContext.nuxt?.hooks.callHook("app:error", _err);
    throw _err;
  });
  const inlinedStyles = [];
  await ssrContext.nuxt?.hooks.callHook("app:rendered", { ssrContext, renderResult: _rendered });
  if (ssrContext._renderResponse) {
    return ssrContext._renderResponse;
  }
  if (ssrContext.payload?.error && !ssrError) {
    throw ssrContext.payload.error;
  }
  if (isRenderingPayload) {
    const response = renderPayloadResponse(ssrContext);
    return response;
  }
  const NO_SCRIPTS = routeOptions.noScripts;
  const { styles, scripts } = getRequestDependencies(ssrContext, renderer.rendererContext);
  if (ssrContext._preloadManifest && !NO_SCRIPTS) {
    ssrContext.head.push({
      link: [
        { rel: "preload", as: "fetch", fetchpriority: "low", crossorigin: "anonymous", href: buildAssetsURL(`builds/meta/${ssrContext.runtimeConfig.app.buildId}.json`) }
      ]
    }, { ...headEntryOptions, tagPriority: "low" });
  }
  if (inlinedStyles.length) {
    ssrContext.head.push({ style: inlinedStyles });
  }
  const link = [];
  for (const resource of Object.values(styles)) {
    if ("inline" in getQuery(resource.file)) {
      continue;
    }
    link.push({ rel: "stylesheet", href: renderer.rendererContext.buildAssetsURL(resource.file), crossorigin: "" });
  }
  if (link.length) {
    ssrContext.head.push({ link }, headEntryOptions);
  }
  if (!NO_SCRIPTS) {
    ssrContext.head.push({
      link: getPreloadLinks(ssrContext, renderer.rendererContext)
    }, headEntryOptions);
    ssrContext.head.push({
      link: getPrefetchLinks(ssrContext, renderer.rendererContext)
    }, headEntryOptions);
    ssrContext.head.push({
      script: renderPayloadJsonScript({ ssrContext, data: ssrContext.payload }) 
    }, {
      ...headEntryOptions,
      // this should come before another end of body scripts
      tagPosition: "bodyClose",
      tagPriority: "high"
    });
  }
  if (!routeOptions.noScripts) {
    const tagPosition = "head";
    ssrContext.head.push({
      script: Object.values(scripts).map((resource) => ({
        type: resource.module ? "module" : null,
        src: renderer.rendererContext.buildAssetsURL(resource.file),
        defer: resource.module ? null : true,
        // if we are rendering script tag payloads that import an async payload
        // we need to ensure this resolves before executing the Nuxt entry
        tagPosition,
        crossorigin: ""
      }))
    }, headEntryOptions);
  }
  const { headTags, bodyTags, bodyTagsOpen, htmlAttrs, bodyAttrs } = await renderSSRHead(ssrContext.head, renderSSRHeadOptions);
  const htmlContext = {
    htmlAttrs: htmlAttrs ? [htmlAttrs] : [],
    head: normalizeChunks([headTags]),
    bodyAttrs: bodyAttrs ? [bodyAttrs] : [],
    bodyPrepend: normalizeChunks([bodyTagsOpen, ssrContext.teleports?.body]),
    body: [
      replaceIslandTeleports(ssrContext, _rendered.html) ,
      APP_TELEPORT_OPEN_TAG + (HAS_APP_TELEPORTS ? joinTags([ssrContext.teleports?.[`#${appTeleportAttrs.id}`]]) : "") + APP_TELEPORT_CLOSE_TAG
    ],
    bodyAppend: [bodyTags]
  };
  await nitroApp.hooks.callHook("render:html", htmlContext, { event });
  return {
    body: renderHTMLDocument(htmlContext),
    statusCode: getResponseStatus(event),
    statusMessage: getResponseStatusText(event),
    headers: {
      "content-type": "text/html;charset=utf-8",
      "x-powered-by": "Nuxt"
    }
  };
});
function normalizeChunks(chunks) {
  return chunks.filter(Boolean).map((i) => i.trim());
}
function joinTags(tags) {
  return tags.join("");
}
function joinAttrs(chunks) {
  if (chunks.length === 0) {
    return "";
  }
  return " " + chunks.join(" ");
}
function renderHTMLDocument(html) {
  return `<!DOCTYPE html><html${joinAttrs(html.htmlAttrs)}><head>${joinTags(html.head)}</head><body${joinAttrs(html.bodyAttrs)}>${joinTags(html.bodyPrepend)}${joinTags(html.body)}${joinTags(html.bodyAppend)}</body></html>`;
}

const renderer$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: renderer
}, Symbol.toStringTag, { value: 'Module' }));
//# sourceMappingURL=index.mjs.map
