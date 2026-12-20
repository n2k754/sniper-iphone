"use strict";
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
  var __commonJS = (cb, mod) => function __require2() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // (disabled):crypto
  var require_crypto = __commonJS({
    "(disabled):crypto"() {
    }
  });

  // node_modules/tweetnacl/nacl-fast.js
  var require_nacl_fast = __commonJS({
    "node_modules/tweetnacl/nacl-fast.js"(exports, module) {
      (function(nacl2) {
        "use strict";
        var gf = function(init) {
          var i, r = new Float64Array(16);
          if (init) for (i = 0; i < init.length; i++) r[i] = init[i];
          return r;
        };
        var randombytes = function() {
          throw new Error("no PRNG");
        };
        var _0 = new Uint8Array(16);
        var _9 = new Uint8Array(32);
        _9[0] = 9;
        var gf0 = gf(), gf1 = gf([1]), _121665 = gf([56129, 1]), D = gf([30883, 4953, 19914, 30187, 55467, 16705, 2637, 112, 59544, 30585, 16505, 36039, 65139, 11119, 27886, 20995]), D2 = gf([61785, 9906, 39828, 60374, 45398, 33411, 5274, 224, 53552, 61171, 33010, 6542, 64743, 22239, 55772, 9222]), X = gf([54554, 36645, 11616, 51542, 42930, 38181, 51040, 26924, 56412, 64982, 57905, 49316, 21502, 52590, 14035, 8553]), Y = gf([26200, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214]), I = gf([41136, 18958, 6951, 50414, 58488, 44335, 6150, 12099, 55207, 15867, 153, 11085, 57099, 20417, 9344, 11139]);
        function ts64(x, i, h, l) {
          x[i] = h >> 24 & 255;
          x[i + 1] = h >> 16 & 255;
          x[i + 2] = h >> 8 & 255;
          x[i + 3] = h & 255;
          x[i + 4] = l >> 24 & 255;
          x[i + 5] = l >> 16 & 255;
          x[i + 6] = l >> 8 & 255;
          x[i + 7] = l & 255;
        }
        function vn(x, xi, y, yi, n) {
          var i, d = 0;
          for (i = 0; i < n; i++) d |= x[xi + i] ^ y[yi + i];
          return (1 & d - 1 >>> 8) - 1;
        }
        function crypto_verify_16(x, xi, y, yi) {
          return vn(x, xi, y, yi, 16);
        }
        function crypto_verify_32(x, xi, y, yi) {
          return vn(x, xi, y, yi, 32);
        }
        function core_salsa20(o, p, k, c) {
          var j0 = c[0] & 255 | (c[1] & 255) << 8 | (c[2] & 255) << 16 | (c[3] & 255) << 24, j1 = k[0] & 255 | (k[1] & 255) << 8 | (k[2] & 255) << 16 | (k[3] & 255) << 24, j2 = k[4] & 255 | (k[5] & 255) << 8 | (k[6] & 255) << 16 | (k[7] & 255) << 24, j3 = k[8] & 255 | (k[9] & 255) << 8 | (k[10] & 255) << 16 | (k[11] & 255) << 24, j4 = k[12] & 255 | (k[13] & 255) << 8 | (k[14] & 255) << 16 | (k[15] & 255) << 24, j5 = c[4] & 255 | (c[5] & 255) << 8 | (c[6] & 255) << 16 | (c[7] & 255) << 24, j6 = p[0] & 255 | (p[1] & 255) << 8 | (p[2] & 255) << 16 | (p[3] & 255) << 24, j7 = p[4] & 255 | (p[5] & 255) << 8 | (p[6] & 255) << 16 | (p[7] & 255) << 24, j8 = p[8] & 255 | (p[9] & 255) << 8 | (p[10] & 255) << 16 | (p[11] & 255) << 24, j9 = p[12] & 255 | (p[13] & 255) << 8 | (p[14] & 255) << 16 | (p[15] & 255) << 24, j10 = c[8] & 255 | (c[9] & 255) << 8 | (c[10] & 255) << 16 | (c[11] & 255) << 24, j11 = k[16] & 255 | (k[17] & 255) << 8 | (k[18] & 255) << 16 | (k[19] & 255) << 24, j12 = k[20] & 255 | (k[21] & 255) << 8 | (k[22] & 255) << 16 | (k[23] & 255) << 24, j13 = k[24] & 255 | (k[25] & 255) << 8 | (k[26] & 255) << 16 | (k[27] & 255) << 24, j14 = k[28] & 255 | (k[29] & 255) << 8 | (k[30] & 255) << 16 | (k[31] & 255) << 24, j15 = c[12] & 255 | (c[13] & 255) << 8 | (c[14] & 255) << 16 | (c[15] & 255) << 24;
          var x0 = j0, x1 = j1, x2 = j2, x3 = j3, x4 = j4, x5 = j5, x6 = j6, x7 = j7, x8 = j8, x9 = j9, x10 = j10, x11 = j11, x12 = j12, x13 = j13, x14 = j14, x15 = j15, u;
          for (var i = 0; i < 20; i += 2) {
            u = x0 + x12 | 0;
            x4 ^= u << 7 | u >>> 32 - 7;
            u = x4 + x0 | 0;
            x8 ^= u << 9 | u >>> 32 - 9;
            u = x8 + x4 | 0;
            x12 ^= u << 13 | u >>> 32 - 13;
            u = x12 + x8 | 0;
            x0 ^= u << 18 | u >>> 32 - 18;
            u = x5 + x1 | 0;
            x9 ^= u << 7 | u >>> 32 - 7;
            u = x9 + x5 | 0;
            x13 ^= u << 9 | u >>> 32 - 9;
            u = x13 + x9 | 0;
            x1 ^= u << 13 | u >>> 32 - 13;
            u = x1 + x13 | 0;
            x5 ^= u << 18 | u >>> 32 - 18;
            u = x10 + x6 | 0;
            x14 ^= u << 7 | u >>> 32 - 7;
            u = x14 + x10 | 0;
            x2 ^= u << 9 | u >>> 32 - 9;
            u = x2 + x14 | 0;
            x6 ^= u << 13 | u >>> 32 - 13;
            u = x6 + x2 | 0;
            x10 ^= u << 18 | u >>> 32 - 18;
            u = x15 + x11 | 0;
            x3 ^= u << 7 | u >>> 32 - 7;
            u = x3 + x15 | 0;
            x7 ^= u << 9 | u >>> 32 - 9;
            u = x7 + x3 | 0;
            x11 ^= u << 13 | u >>> 32 - 13;
            u = x11 + x7 | 0;
            x15 ^= u << 18 | u >>> 32 - 18;
            u = x0 + x3 | 0;
            x1 ^= u << 7 | u >>> 32 - 7;
            u = x1 + x0 | 0;
            x2 ^= u << 9 | u >>> 32 - 9;
            u = x2 + x1 | 0;
            x3 ^= u << 13 | u >>> 32 - 13;
            u = x3 + x2 | 0;
            x0 ^= u << 18 | u >>> 32 - 18;
            u = x5 + x4 | 0;
            x6 ^= u << 7 | u >>> 32 - 7;
            u = x6 + x5 | 0;
            x7 ^= u << 9 | u >>> 32 - 9;
            u = x7 + x6 | 0;
            x4 ^= u << 13 | u >>> 32 - 13;
            u = x4 + x7 | 0;
            x5 ^= u << 18 | u >>> 32 - 18;
            u = x10 + x9 | 0;
            x11 ^= u << 7 | u >>> 32 - 7;
            u = x11 + x10 | 0;
            x8 ^= u << 9 | u >>> 32 - 9;
            u = x8 + x11 | 0;
            x9 ^= u << 13 | u >>> 32 - 13;
            u = x9 + x8 | 0;
            x10 ^= u << 18 | u >>> 32 - 18;
            u = x15 + x14 | 0;
            x12 ^= u << 7 | u >>> 32 - 7;
            u = x12 + x15 | 0;
            x13 ^= u << 9 | u >>> 32 - 9;
            u = x13 + x12 | 0;
            x14 ^= u << 13 | u >>> 32 - 13;
            u = x14 + x13 | 0;
            x15 ^= u << 18 | u >>> 32 - 18;
          }
          x0 = x0 + j0 | 0;
          x1 = x1 + j1 | 0;
          x2 = x2 + j2 | 0;
          x3 = x3 + j3 | 0;
          x4 = x4 + j4 | 0;
          x5 = x5 + j5 | 0;
          x6 = x6 + j6 | 0;
          x7 = x7 + j7 | 0;
          x8 = x8 + j8 | 0;
          x9 = x9 + j9 | 0;
          x10 = x10 + j10 | 0;
          x11 = x11 + j11 | 0;
          x12 = x12 + j12 | 0;
          x13 = x13 + j13 | 0;
          x14 = x14 + j14 | 0;
          x15 = x15 + j15 | 0;
          o[0] = x0 >>> 0 & 255;
          o[1] = x0 >>> 8 & 255;
          o[2] = x0 >>> 16 & 255;
          o[3] = x0 >>> 24 & 255;
          o[4] = x1 >>> 0 & 255;
          o[5] = x1 >>> 8 & 255;
          o[6] = x1 >>> 16 & 255;
          o[7] = x1 >>> 24 & 255;
          o[8] = x2 >>> 0 & 255;
          o[9] = x2 >>> 8 & 255;
          o[10] = x2 >>> 16 & 255;
          o[11] = x2 >>> 24 & 255;
          o[12] = x3 >>> 0 & 255;
          o[13] = x3 >>> 8 & 255;
          o[14] = x3 >>> 16 & 255;
          o[15] = x3 >>> 24 & 255;
          o[16] = x4 >>> 0 & 255;
          o[17] = x4 >>> 8 & 255;
          o[18] = x4 >>> 16 & 255;
          o[19] = x4 >>> 24 & 255;
          o[20] = x5 >>> 0 & 255;
          o[21] = x5 >>> 8 & 255;
          o[22] = x5 >>> 16 & 255;
          o[23] = x5 >>> 24 & 255;
          o[24] = x6 >>> 0 & 255;
          o[25] = x6 >>> 8 & 255;
          o[26] = x6 >>> 16 & 255;
          o[27] = x6 >>> 24 & 255;
          o[28] = x7 >>> 0 & 255;
          o[29] = x7 >>> 8 & 255;
          o[30] = x7 >>> 16 & 255;
          o[31] = x7 >>> 24 & 255;
          o[32] = x8 >>> 0 & 255;
          o[33] = x8 >>> 8 & 255;
          o[34] = x8 >>> 16 & 255;
          o[35] = x8 >>> 24 & 255;
          o[36] = x9 >>> 0 & 255;
          o[37] = x9 >>> 8 & 255;
          o[38] = x9 >>> 16 & 255;
          o[39] = x9 >>> 24 & 255;
          o[40] = x10 >>> 0 & 255;
          o[41] = x10 >>> 8 & 255;
          o[42] = x10 >>> 16 & 255;
          o[43] = x10 >>> 24 & 255;
          o[44] = x11 >>> 0 & 255;
          o[45] = x11 >>> 8 & 255;
          o[46] = x11 >>> 16 & 255;
          o[47] = x11 >>> 24 & 255;
          o[48] = x12 >>> 0 & 255;
          o[49] = x12 >>> 8 & 255;
          o[50] = x12 >>> 16 & 255;
          o[51] = x12 >>> 24 & 255;
          o[52] = x13 >>> 0 & 255;
          o[53] = x13 >>> 8 & 255;
          o[54] = x13 >>> 16 & 255;
          o[55] = x13 >>> 24 & 255;
          o[56] = x14 >>> 0 & 255;
          o[57] = x14 >>> 8 & 255;
          o[58] = x14 >>> 16 & 255;
          o[59] = x14 >>> 24 & 255;
          o[60] = x15 >>> 0 & 255;
          o[61] = x15 >>> 8 & 255;
          o[62] = x15 >>> 16 & 255;
          o[63] = x15 >>> 24 & 255;
        }
        function core_hsalsa20(o, p, k, c) {
          var j0 = c[0] & 255 | (c[1] & 255) << 8 | (c[2] & 255) << 16 | (c[3] & 255) << 24, j1 = k[0] & 255 | (k[1] & 255) << 8 | (k[2] & 255) << 16 | (k[3] & 255) << 24, j2 = k[4] & 255 | (k[5] & 255) << 8 | (k[6] & 255) << 16 | (k[7] & 255) << 24, j3 = k[8] & 255 | (k[9] & 255) << 8 | (k[10] & 255) << 16 | (k[11] & 255) << 24, j4 = k[12] & 255 | (k[13] & 255) << 8 | (k[14] & 255) << 16 | (k[15] & 255) << 24, j5 = c[4] & 255 | (c[5] & 255) << 8 | (c[6] & 255) << 16 | (c[7] & 255) << 24, j6 = p[0] & 255 | (p[1] & 255) << 8 | (p[2] & 255) << 16 | (p[3] & 255) << 24, j7 = p[4] & 255 | (p[5] & 255) << 8 | (p[6] & 255) << 16 | (p[7] & 255) << 24, j8 = p[8] & 255 | (p[9] & 255) << 8 | (p[10] & 255) << 16 | (p[11] & 255) << 24, j9 = p[12] & 255 | (p[13] & 255) << 8 | (p[14] & 255) << 16 | (p[15] & 255) << 24, j10 = c[8] & 255 | (c[9] & 255) << 8 | (c[10] & 255) << 16 | (c[11] & 255) << 24, j11 = k[16] & 255 | (k[17] & 255) << 8 | (k[18] & 255) << 16 | (k[19] & 255) << 24, j12 = k[20] & 255 | (k[21] & 255) << 8 | (k[22] & 255) << 16 | (k[23] & 255) << 24, j13 = k[24] & 255 | (k[25] & 255) << 8 | (k[26] & 255) << 16 | (k[27] & 255) << 24, j14 = k[28] & 255 | (k[29] & 255) << 8 | (k[30] & 255) << 16 | (k[31] & 255) << 24, j15 = c[12] & 255 | (c[13] & 255) << 8 | (c[14] & 255) << 16 | (c[15] & 255) << 24;
          var x0 = j0, x1 = j1, x2 = j2, x3 = j3, x4 = j4, x5 = j5, x6 = j6, x7 = j7, x8 = j8, x9 = j9, x10 = j10, x11 = j11, x12 = j12, x13 = j13, x14 = j14, x15 = j15, u;
          for (var i = 0; i < 20; i += 2) {
            u = x0 + x12 | 0;
            x4 ^= u << 7 | u >>> 32 - 7;
            u = x4 + x0 | 0;
            x8 ^= u << 9 | u >>> 32 - 9;
            u = x8 + x4 | 0;
            x12 ^= u << 13 | u >>> 32 - 13;
            u = x12 + x8 | 0;
            x0 ^= u << 18 | u >>> 32 - 18;
            u = x5 + x1 | 0;
            x9 ^= u << 7 | u >>> 32 - 7;
            u = x9 + x5 | 0;
            x13 ^= u << 9 | u >>> 32 - 9;
            u = x13 + x9 | 0;
            x1 ^= u << 13 | u >>> 32 - 13;
            u = x1 + x13 | 0;
            x5 ^= u << 18 | u >>> 32 - 18;
            u = x10 + x6 | 0;
            x14 ^= u << 7 | u >>> 32 - 7;
            u = x14 + x10 | 0;
            x2 ^= u << 9 | u >>> 32 - 9;
            u = x2 + x14 | 0;
            x6 ^= u << 13 | u >>> 32 - 13;
            u = x6 + x2 | 0;
            x10 ^= u << 18 | u >>> 32 - 18;
            u = x15 + x11 | 0;
            x3 ^= u << 7 | u >>> 32 - 7;
            u = x3 + x15 | 0;
            x7 ^= u << 9 | u >>> 32 - 9;
            u = x7 + x3 | 0;
            x11 ^= u << 13 | u >>> 32 - 13;
            u = x11 + x7 | 0;
            x15 ^= u << 18 | u >>> 32 - 18;
            u = x0 + x3 | 0;
            x1 ^= u << 7 | u >>> 32 - 7;
            u = x1 + x0 | 0;
            x2 ^= u << 9 | u >>> 32 - 9;
            u = x2 + x1 | 0;
            x3 ^= u << 13 | u >>> 32 - 13;
            u = x3 + x2 | 0;
            x0 ^= u << 18 | u >>> 32 - 18;
            u = x5 + x4 | 0;
            x6 ^= u << 7 | u >>> 32 - 7;
            u = x6 + x5 | 0;
            x7 ^= u << 9 | u >>> 32 - 9;
            u = x7 + x6 | 0;
            x4 ^= u << 13 | u >>> 32 - 13;
            u = x4 + x7 | 0;
            x5 ^= u << 18 | u >>> 32 - 18;
            u = x10 + x9 | 0;
            x11 ^= u << 7 | u >>> 32 - 7;
            u = x11 + x10 | 0;
            x8 ^= u << 9 | u >>> 32 - 9;
            u = x8 + x11 | 0;
            x9 ^= u << 13 | u >>> 32 - 13;
            u = x9 + x8 | 0;
            x10 ^= u << 18 | u >>> 32 - 18;
            u = x15 + x14 | 0;
            x12 ^= u << 7 | u >>> 32 - 7;
            u = x12 + x15 | 0;
            x13 ^= u << 9 | u >>> 32 - 9;
            u = x13 + x12 | 0;
            x14 ^= u << 13 | u >>> 32 - 13;
            u = x14 + x13 | 0;
            x15 ^= u << 18 | u >>> 32 - 18;
          }
          o[0] = x0 >>> 0 & 255;
          o[1] = x0 >>> 8 & 255;
          o[2] = x0 >>> 16 & 255;
          o[3] = x0 >>> 24 & 255;
          o[4] = x5 >>> 0 & 255;
          o[5] = x5 >>> 8 & 255;
          o[6] = x5 >>> 16 & 255;
          o[7] = x5 >>> 24 & 255;
          o[8] = x10 >>> 0 & 255;
          o[9] = x10 >>> 8 & 255;
          o[10] = x10 >>> 16 & 255;
          o[11] = x10 >>> 24 & 255;
          o[12] = x15 >>> 0 & 255;
          o[13] = x15 >>> 8 & 255;
          o[14] = x15 >>> 16 & 255;
          o[15] = x15 >>> 24 & 255;
          o[16] = x6 >>> 0 & 255;
          o[17] = x6 >>> 8 & 255;
          o[18] = x6 >>> 16 & 255;
          o[19] = x6 >>> 24 & 255;
          o[20] = x7 >>> 0 & 255;
          o[21] = x7 >>> 8 & 255;
          o[22] = x7 >>> 16 & 255;
          o[23] = x7 >>> 24 & 255;
          o[24] = x8 >>> 0 & 255;
          o[25] = x8 >>> 8 & 255;
          o[26] = x8 >>> 16 & 255;
          o[27] = x8 >>> 24 & 255;
          o[28] = x9 >>> 0 & 255;
          o[29] = x9 >>> 8 & 255;
          o[30] = x9 >>> 16 & 255;
          o[31] = x9 >>> 24 & 255;
        }
        function crypto_core_salsa20(out2, inp, k, c) {
          core_salsa20(out2, inp, k, c);
        }
        function crypto_core_hsalsa20(out2, inp, k, c) {
          core_hsalsa20(out2, inp, k, c);
        }
        var sigma = new Uint8Array([101, 120, 112, 97, 110, 100, 32, 51, 50, 45, 98, 121, 116, 101, 32, 107]);
        function crypto_stream_salsa20_xor(c, cpos, m, mpos, b, n, k) {
          var z = new Uint8Array(16), x = new Uint8Array(64);
          var u, i;
          for (i = 0; i < 16; i++) z[i] = 0;
          for (i = 0; i < 8; i++) z[i] = n[i];
          while (b >= 64) {
            crypto_core_salsa20(x, z, k, sigma);
            for (i = 0; i < 64; i++) c[cpos + i] = m[mpos + i] ^ x[i];
            u = 1;
            for (i = 8; i < 16; i++) {
              u = u + (z[i] & 255) | 0;
              z[i] = u & 255;
              u >>>= 8;
            }
            b -= 64;
            cpos += 64;
            mpos += 64;
          }
          if (b > 0) {
            crypto_core_salsa20(x, z, k, sigma);
            for (i = 0; i < b; i++) c[cpos + i] = m[mpos + i] ^ x[i];
          }
          return 0;
        }
        function crypto_stream_salsa20(c, cpos, b, n, k) {
          var z = new Uint8Array(16), x = new Uint8Array(64);
          var u, i;
          for (i = 0; i < 16; i++) z[i] = 0;
          for (i = 0; i < 8; i++) z[i] = n[i];
          while (b >= 64) {
            crypto_core_salsa20(x, z, k, sigma);
            for (i = 0; i < 64; i++) c[cpos + i] = x[i];
            u = 1;
            for (i = 8; i < 16; i++) {
              u = u + (z[i] & 255) | 0;
              z[i] = u & 255;
              u >>>= 8;
            }
            b -= 64;
            cpos += 64;
          }
          if (b > 0) {
            crypto_core_salsa20(x, z, k, sigma);
            for (i = 0; i < b; i++) c[cpos + i] = x[i];
          }
          return 0;
        }
        function crypto_stream(c, cpos, d, n, k) {
          var s = new Uint8Array(32);
          crypto_core_hsalsa20(s, n, k, sigma);
          var sn = new Uint8Array(8);
          for (var i = 0; i < 8; i++) sn[i] = n[i + 16];
          return crypto_stream_salsa20(c, cpos, d, sn, s);
        }
        function crypto_stream_xor(c, cpos, m, mpos, d, n, k) {
          var s = new Uint8Array(32);
          crypto_core_hsalsa20(s, n, k, sigma);
          var sn = new Uint8Array(8);
          for (var i = 0; i < 8; i++) sn[i] = n[i + 16];
          return crypto_stream_salsa20_xor(c, cpos, m, mpos, d, sn, s);
        }
        var poly1305 = function(key) {
          this.buffer = new Uint8Array(16);
          this.r = new Uint16Array(10);
          this.h = new Uint16Array(10);
          this.pad = new Uint16Array(8);
          this.leftover = 0;
          this.fin = 0;
          var t0, t1, t2, t3, t4, t5, t6, t7;
          t0 = key[0] & 255 | (key[1] & 255) << 8;
          this.r[0] = t0 & 8191;
          t1 = key[2] & 255 | (key[3] & 255) << 8;
          this.r[1] = (t0 >>> 13 | t1 << 3) & 8191;
          t2 = key[4] & 255 | (key[5] & 255) << 8;
          this.r[2] = (t1 >>> 10 | t2 << 6) & 7939;
          t3 = key[6] & 255 | (key[7] & 255) << 8;
          this.r[3] = (t2 >>> 7 | t3 << 9) & 8191;
          t4 = key[8] & 255 | (key[9] & 255) << 8;
          this.r[4] = (t3 >>> 4 | t4 << 12) & 255;
          this.r[5] = t4 >>> 1 & 8190;
          t5 = key[10] & 255 | (key[11] & 255) << 8;
          this.r[6] = (t4 >>> 14 | t5 << 2) & 8191;
          t6 = key[12] & 255 | (key[13] & 255) << 8;
          this.r[7] = (t5 >>> 11 | t6 << 5) & 8065;
          t7 = key[14] & 255 | (key[15] & 255) << 8;
          this.r[8] = (t6 >>> 8 | t7 << 8) & 8191;
          this.r[9] = t7 >>> 5 & 127;
          this.pad[0] = key[16] & 255 | (key[17] & 255) << 8;
          this.pad[1] = key[18] & 255 | (key[19] & 255) << 8;
          this.pad[2] = key[20] & 255 | (key[21] & 255) << 8;
          this.pad[3] = key[22] & 255 | (key[23] & 255) << 8;
          this.pad[4] = key[24] & 255 | (key[25] & 255) << 8;
          this.pad[5] = key[26] & 255 | (key[27] & 255) << 8;
          this.pad[6] = key[28] & 255 | (key[29] & 255) << 8;
          this.pad[7] = key[30] & 255 | (key[31] & 255) << 8;
        };
        poly1305.prototype.blocks = function(m, mpos, bytes) {
          var hibit = this.fin ? 0 : 1 << 11;
          var t0, t1, t2, t3, t4, t5, t6, t7, c;
          var d0, d1, d2, d3, d4, d5, d6, d7, d8, d9;
          var h0 = this.h[0], h1 = this.h[1], h2 = this.h[2], h3 = this.h[3], h4 = this.h[4], h5 = this.h[5], h6 = this.h[6], h7 = this.h[7], h8 = this.h[8], h9 = this.h[9];
          var r0 = this.r[0], r1 = this.r[1], r2 = this.r[2], r3 = this.r[3], r4 = this.r[4], r5 = this.r[5], r6 = this.r[6], r7 = this.r[7], r8 = this.r[8], r9 = this.r[9];
          while (bytes >= 16) {
            t0 = m[mpos + 0] & 255 | (m[mpos + 1] & 255) << 8;
            h0 += t0 & 8191;
            t1 = m[mpos + 2] & 255 | (m[mpos + 3] & 255) << 8;
            h1 += (t0 >>> 13 | t1 << 3) & 8191;
            t2 = m[mpos + 4] & 255 | (m[mpos + 5] & 255) << 8;
            h2 += (t1 >>> 10 | t2 << 6) & 8191;
            t3 = m[mpos + 6] & 255 | (m[mpos + 7] & 255) << 8;
            h3 += (t2 >>> 7 | t3 << 9) & 8191;
            t4 = m[mpos + 8] & 255 | (m[mpos + 9] & 255) << 8;
            h4 += (t3 >>> 4 | t4 << 12) & 8191;
            h5 += t4 >>> 1 & 8191;
            t5 = m[mpos + 10] & 255 | (m[mpos + 11] & 255) << 8;
            h6 += (t4 >>> 14 | t5 << 2) & 8191;
            t6 = m[mpos + 12] & 255 | (m[mpos + 13] & 255) << 8;
            h7 += (t5 >>> 11 | t6 << 5) & 8191;
            t7 = m[mpos + 14] & 255 | (m[mpos + 15] & 255) << 8;
            h8 += (t6 >>> 8 | t7 << 8) & 8191;
            h9 += t7 >>> 5 | hibit;
            c = 0;
            d0 = c;
            d0 += h0 * r0;
            d0 += h1 * (5 * r9);
            d0 += h2 * (5 * r8);
            d0 += h3 * (5 * r7);
            d0 += h4 * (5 * r6);
            c = d0 >>> 13;
            d0 &= 8191;
            d0 += h5 * (5 * r5);
            d0 += h6 * (5 * r4);
            d0 += h7 * (5 * r3);
            d0 += h8 * (5 * r2);
            d0 += h9 * (5 * r1);
            c += d0 >>> 13;
            d0 &= 8191;
            d1 = c;
            d1 += h0 * r1;
            d1 += h1 * r0;
            d1 += h2 * (5 * r9);
            d1 += h3 * (5 * r8);
            d1 += h4 * (5 * r7);
            c = d1 >>> 13;
            d1 &= 8191;
            d1 += h5 * (5 * r6);
            d1 += h6 * (5 * r5);
            d1 += h7 * (5 * r4);
            d1 += h8 * (5 * r3);
            d1 += h9 * (5 * r2);
            c += d1 >>> 13;
            d1 &= 8191;
            d2 = c;
            d2 += h0 * r2;
            d2 += h1 * r1;
            d2 += h2 * r0;
            d2 += h3 * (5 * r9);
            d2 += h4 * (5 * r8);
            c = d2 >>> 13;
            d2 &= 8191;
            d2 += h5 * (5 * r7);
            d2 += h6 * (5 * r6);
            d2 += h7 * (5 * r5);
            d2 += h8 * (5 * r4);
            d2 += h9 * (5 * r3);
            c += d2 >>> 13;
            d2 &= 8191;
            d3 = c;
            d3 += h0 * r3;
            d3 += h1 * r2;
            d3 += h2 * r1;
            d3 += h3 * r0;
            d3 += h4 * (5 * r9);
            c = d3 >>> 13;
            d3 &= 8191;
            d3 += h5 * (5 * r8);
            d3 += h6 * (5 * r7);
            d3 += h7 * (5 * r6);
            d3 += h8 * (5 * r5);
            d3 += h9 * (5 * r4);
            c += d3 >>> 13;
            d3 &= 8191;
            d4 = c;
            d4 += h0 * r4;
            d4 += h1 * r3;
            d4 += h2 * r2;
            d4 += h3 * r1;
            d4 += h4 * r0;
            c = d4 >>> 13;
            d4 &= 8191;
            d4 += h5 * (5 * r9);
            d4 += h6 * (5 * r8);
            d4 += h7 * (5 * r7);
            d4 += h8 * (5 * r6);
            d4 += h9 * (5 * r5);
            c += d4 >>> 13;
            d4 &= 8191;
            d5 = c;
            d5 += h0 * r5;
            d5 += h1 * r4;
            d5 += h2 * r3;
            d5 += h3 * r2;
            d5 += h4 * r1;
            c = d5 >>> 13;
            d5 &= 8191;
            d5 += h5 * r0;
            d5 += h6 * (5 * r9);
            d5 += h7 * (5 * r8);
            d5 += h8 * (5 * r7);
            d5 += h9 * (5 * r6);
            c += d5 >>> 13;
            d5 &= 8191;
            d6 = c;
            d6 += h0 * r6;
            d6 += h1 * r5;
            d6 += h2 * r4;
            d6 += h3 * r3;
            d6 += h4 * r2;
            c = d6 >>> 13;
            d6 &= 8191;
            d6 += h5 * r1;
            d6 += h6 * r0;
            d6 += h7 * (5 * r9);
            d6 += h8 * (5 * r8);
            d6 += h9 * (5 * r7);
            c += d6 >>> 13;
            d6 &= 8191;
            d7 = c;
            d7 += h0 * r7;
            d7 += h1 * r6;
            d7 += h2 * r5;
            d7 += h3 * r4;
            d7 += h4 * r3;
            c = d7 >>> 13;
            d7 &= 8191;
            d7 += h5 * r2;
            d7 += h6 * r1;
            d7 += h7 * r0;
            d7 += h8 * (5 * r9);
            d7 += h9 * (5 * r8);
            c += d7 >>> 13;
            d7 &= 8191;
            d8 = c;
            d8 += h0 * r8;
            d8 += h1 * r7;
            d8 += h2 * r6;
            d8 += h3 * r5;
            d8 += h4 * r4;
            c = d8 >>> 13;
            d8 &= 8191;
            d8 += h5 * r3;
            d8 += h6 * r2;
            d8 += h7 * r1;
            d8 += h8 * r0;
            d8 += h9 * (5 * r9);
            c += d8 >>> 13;
            d8 &= 8191;
            d9 = c;
            d9 += h0 * r9;
            d9 += h1 * r8;
            d9 += h2 * r7;
            d9 += h3 * r6;
            d9 += h4 * r5;
            c = d9 >>> 13;
            d9 &= 8191;
            d9 += h5 * r4;
            d9 += h6 * r3;
            d9 += h7 * r2;
            d9 += h8 * r1;
            d9 += h9 * r0;
            c += d9 >>> 13;
            d9 &= 8191;
            c = (c << 2) + c | 0;
            c = c + d0 | 0;
            d0 = c & 8191;
            c = c >>> 13;
            d1 += c;
            h0 = d0;
            h1 = d1;
            h2 = d2;
            h3 = d3;
            h4 = d4;
            h5 = d5;
            h6 = d6;
            h7 = d7;
            h8 = d8;
            h9 = d9;
            mpos += 16;
            bytes -= 16;
          }
          this.h[0] = h0;
          this.h[1] = h1;
          this.h[2] = h2;
          this.h[3] = h3;
          this.h[4] = h4;
          this.h[5] = h5;
          this.h[6] = h6;
          this.h[7] = h7;
          this.h[8] = h8;
          this.h[9] = h9;
        };
        poly1305.prototype.finish = function(mac, macpos) {
          var g = new Uint16Array(10);
          var c, mask, f, i;
          if (this.leftover) {
            i = this.leftover;
            this.buffer[i++] = 1;
            for (; i < 16; i++) this.buffer[i] = 0;
            this.fin = 1;
            this.blocks(this.buffer, 0, 16);
          }
          c = this.h[1] >>> 13;
          this.h[1] &= 8191;
          for (i = 2; i < 10; i++) {
            this.h[i] += c;
            c = this.h[i] >>> 13;
            this.h[i] &= 8191;
          }
          this.h[0] += c * 5;
          c = this.h[0] >>> 13;
          this.h[0] &= 8191;
          this.h[1] += c;
          c = this.h[1] >>> 13;
          this.h[1] &= 8191;
          this.h[2] += c;
          g[0] = this.h[0] + 5;
          c = g[0] >>> 13;
          g[0] &= 8191;
          for (i = 1; i < 10; i++) {
            g[i] = this.h[i] + c;
            c = g[i] >>> 13;
            g[i] &= 8191;
          }
          g[9] -= 1 << 13;
          mask = (c ^ 1) - 1;
          for (i = 0; i < 10; i++) g[i] &= mask;
          mask = ~mask;
          for (i = 0; i < 10; i++) this.h[i] = this.h[i] & mask | g[i];
          this.h[0] = (this.h[0] | this.h[1] << 13) & 65535;
          this.h[1] = (this.h[1] >>> 3 | this.h[2] << 10) & 65535;
          this.h[2] = (this.h[2] >>> 6 | this.h[3] << 7) & 65535;
          this.h[3] = (this.h[3] >>> 9 | this.h[4] << 4) & 65535;
          this.h[4] = (this.h[4] >>> 12 | this.h[5] << 1 | this.h[6] << 14) & 65535;
          this.h[5] = (this.h[6] >>> 2 | this.h[7] << 11) & 65535;
          this.h[6] = (this.h[7] >>> 5 | this.h[8] << 8) & 65535;
          this.h[7] = (this.h[8] >>> 8 | this.h[9] << 5) & 65535;
          f = this.h[0] + this.pad[0];
          this.h[0] = f & 65535;
          for (i = 1; i < 8; i++) {
            f = (this.h[i] + this.pad[i] | 0) + (f >>> 16) | 0;
            this.h[i] = f & 65535;
          }
          mac[macpos + 0] = this.h[0] >>> 0 & 255;
          mac[macpos + 1] = this.h[0] >>> 8 & 255;
          mac[macpos + 2] = this.h[1] >>> 0 & 255;
          mac[macpos + 3] = this.h[1] >>> 8 & 255;
          mac[macpos + 4] = this.h[2] >>> 0 & 255;
          mac[macpos + 5] = this.h[2] >>> 8 & 255;
          mac[macpos + 6] = this.h[3] >>> 0 & 255;
          mac[macpos + 7] = this.h[3] >>> 8 & 255;
          mac[macpos + 8] = this.h[4] >>> 0 & 255;
          mac[macpos + 9] = this.h[4] >>> 8 & 255;
          mac[macpos + 10] = this.h[5] >>> 0 & 255;
          mac[macpos + 11] = this.h[5] >>> 8 & 255;
          mac[macpos + 12] = this.h[6] >>> 0 & 255;
          mac[macpos + 13] = this.h[6] >>> 8 & 255;
          mac[macpos + 14] = this.h[7] >>> 0 & 255;
          mac[macpos + 15] = this.h[7] >>> 8 & 255;
        };
        poly1305.prototype.update = function(m, mpos, bytes) {
          var i, want;
          if (this.leftover) {
            want = 16 - this.leftover;
            if (want > bytes)
              want = bytes;
            for (i = 0; i < want; i++)
              this.buffer[this.leftover + i] = m[mpos + i];
            bytes -= want;
            mpos += want;
            this.leftover += want;
            if (this.leftover < 16)
              return;
            this.blocks(this.buffer, 0, 16);
            this.leftover = 0;
          }
          if (bytes >= 16) {
            want = bytes - bytes % 16;
            this.blocks(m, mpos, want);
            mpos += want;
            bytes -= want;
          }
          if (bytes) {
            for (i = 0; i < bytes; i++)
              this.buffer[this.leftover + i] = m[mpos + i];
            this.leftover += bytes;
          }
        };
        function crypto_onetimeauth(out2, outpos, m, mpos, n, k) {
          var s = new poly1305(k);
          s.update(m, mpos, n);
          s.finish(out2, outpos);
          return 0;
        }
        function crypto_onetimeauth_verify(h, hpos, m, mpos, n, k) {
          var x = new Uint8Array(16);
          crypto_onetimeauth(x, 0, m, mpos, n, k);
          return crypto_verify_16(h, hpos, x, 0);
        }
        function crypto_secretbox(c, m, d, n, k) {
          var i;
          if (d < 32) return -1;
          crypto_stream_xor(c, 0, m, 0, d, n, k);
          crypto_onetimeauth(c, 16, c, 32, d - 32, c);
          for (i = 0; i < 16; i++) c[i] = 0;
          return 0;
        }
        function crypto_secretbox_open(m, c, d, n, k) {
          var i;
          var x = new Uint8Array(32);
          if (d < 32) return -1;
          crypto_stream(x, 0, 32, n, k);
          if (crypto_onetimeauth_verify(c, 16, c, 32, d - 32, x) !== 0) return -1;
          crypto_stream_xor(m, 0, c, 0, d, n, k);
          for (i = 0; i < 32; i++) m[i] = 0;
          return 0;
        }
        function set25519(r, a) {
          var i;
          for (i = 0; i < 16; i++) r[i] = a[i] | 0;
        }
        function car25519(o) {
          var i, v, c = 1;
          for (i = 0; i < 16; i++) {
            v = o[i] + c + 65535;
            c = Math.floor(v / 65536);
            o[i] = v - c * 65536;
          }
          o[0] += c - 1 + 37 * (c - 1);
        }
        function sel25519(p, q, b) {
          var t, c = ~(b - 1);
          for (var i = 0; i < 16; i++) {
            t = c & (p[i] ^ q[i]);
            p[i] ^= t;
            q[i] ^= t;
          }
        }
        function pack25519(o, n) {
          var i, j, b;
          var m = gf(), t = gf();
          for (i = 0; i < 16; i++) t[i] = n[i];
          car25519(t);
          car25519(t);
          car25519(t);
          for (j = 0; j < 2; j++) {
            m[0] = t[0] - 65517;
            for (i = 1; i < 15; i++) {
              m[i] = t[i] - 65535 - (m[i - 1] >> 16 & 1);
              m[i - 1] &= 65535;
            }
            m[15] = t[15] - 32767 - (m[14] >> 16 & 1);
            b = m[15] >> 16 & 1;
            m[14] &= 65535;
            sel25519(t, m, 1 - b);
          }
          for (i = 0; i < 16; i++) {
            o[2 * i] = t[i] & 255;
            o[2 * i + 1] = t[i] >> 8;
          }
        }
        function neq25519(a, b) {
          var c = new Uint8Array(32), d = new Uint8Array(32);
          pack25519(c, a);
          pack25519(d, b);
          return crypto_verify_32(c, 0, d, 0);
        }
        function par25519(a) {
          var d = new Uint8Array(32);
          pack25519(d, a);
          return d[0] & 1;
        }
        function unpack25519(o, n) {
          var i;
          for (i = 0; i < 16; i++) o[i] = n[2 * i] + (n[2 * i + 1] << 8);
          o[15] &= 32767;
        }
        function A(o, a, b) {
          for (var i = 0; i < 16; i++) o[i] = a[i] + b[i];
        }
        function Z(o, a, b) {
          for (var i = 0; i < 16; i++) o[i] = a[i] - b[i];
        }
        function M(o, a, b) {
          var v, c, t0 = 0, t1 = 0, t2 = 0, t3 = 0, t4 = 0, t5 = 0, t6 = 0, t7 = 0, t8 = 0, t9 = 0, t10 = 0, t11 = 0, t12 = 0, t13 = 0, t14 = 0, t15 = 0, t16 = 0, t17 = 0, t18 = 0, t19 = 0, t20 = 0, t21 = 0, t22 = 0, t23 = 0, t24 = 0, t25 = 0, t26 = 0, t27 = 0, t28 = 0, t29 = 0, t30 = 0, b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3], b4 = b[4], b5 = b[5], b6 = b[6], b7 = b[7], b8 = b[8], b9 = b[9], b10 = b[10], b11 = b[11], b12 = b[12], b13 = b[13], b14 = b[14], b15 = b[15];
          v = a[0];
          t0 += v * b0;
          t1 += v * b1;
          t2 += v * b2;
          t3 += v * b3;
          t4 += v * b4;
          t5 += v * b5;
          t6 += v * b6;
          t7 += v * b7;
          t8 += v * b8;
          t9 += v * b9;
          t10 += v * b10;
          t11 += v * b11;
          t12 += v * b12;
          t13 += v * b13;
          t14 += v * b14;
          t15 += v * b15;
          v = a[1];
          t1 += v * b0;
          t2 += v * b1;
          t3 += v * b2;
          t4 += v * b3;
          t5 += v * b4;
          t6 += v * b5;
          t7 += v * b6;
          t8 += v * b7;
          t9 += v * b8;
          t10 += v * b9;
          t11 += v * b10;
          t12 += v * b11;
          t13 += v * b12;
          t14 += v * b13;
          t15 += v * b14;
          t16 += v * b15;
          v = a[2];
          t2 += v * b0;
          t3 += v * b1;
          t4 += v * b2;
          t5 += v * b3;
          t6 += v * b4;
          t7 += v * b5;
          t8 += v * b6;
          t9 += v * b7;
          t10 += v * b8;
          t11 += v * b9;
          t12 += v * b10;
          t13 += v * b11;
          t14 += v * b12;
          t15 += v * b13;
          t16 += v * b14;
          t17 += v * b15;
          v = a[3];
          t3 += v * b0;
          t4 += v * b1;
          t5 += v * b2;
          t6 += v * b3;
          t7 += v * b4;
          t8 += v * b5;
          t9 += v * b6;
          t10 += v * b7;
          t11 += v * b8;
          t12 += v * b9;
          t13 += v * b10;
          t14 += v * b11;
          t15 += v * b12;
          t16 += v * b13;
          t17 += v * b14;
          t18 += v * b15;
          v = a[4];
          t4 += v * b0;
          t5 += v * b1;
          t6 += v * b2;
          t7 += v * b3;
          t8 += v * b4;
          t9 += v * b5;
          t10 += v * b6;
          t11 += v * b7;
          t12 += v * b8;
          t13 += v * b9;
          t14 += v * b10;
          t15 += v * b11;
          t16 += v * b12;
          t17 += v * b13;
          t18 += v * b14;
          t19 += v * b15;
          v = a[5];
          t5 += v * b0;
          t6 += v * b1;
          t7 += v * b2;
          t8 += v * b3;
          t9 += v * b4;
          t10 += v * b5;
          t11 += v * b6;
          t12 += v * b7;
          t13 += v * b8;
          t14 += v * b9;
          t15 += v * b10;
          t16 += v * b11;
          t17 += v * b12;
          t18 += v * b13;
          t19 += v * b14;
          t20 += v * b15;
          v = a[6];
          t6 += v * b0;
          t7 += v * b1;
          t8 += v * b2;
          t9 += v * b3;
          t10 += v * b4;
          t11 += v * b5;
          t12 += v * b6;
          t13 += v * b7;
          t14 += v * b8;
          t15 += v * b9;
          t16 += v * b10;
          t17 += v * b11;
          t18 += v * b12;
          t19 += v * b13;
          t20 += v * b14;
          t21 += v * b15;
          v = a[7];
          t7 += v * b0;
          t8 += v * b1;
          t9 += v * b2;
          t10 += v * b3;
          t11 += v * b4;
          t12 += v * b5;
          t13 += v * b6;
          t14 += v * b7;
          t15 += v * b8;
          t16 += v * b9;
          t17 += v * b10;
          t18 += v * b11;
          t19 += v * b12;
          t20 += v * b13;
          t21 += v * b14;
          t22 += v * b15;
          v = a[8];
          t8 += v * b0;
          t9 += v * b1;
          t10 += v * b2;
          t11 += v * b3;
          t12 += v * b4;
          t13 += v * b5;
          t14 += v * b6;
          t15 += v * b7;
          t16 += v * b8;
          t17 += v * b9;
          t18 += v * b10;
          t19 += v * b11;
          t20 += v * b12;
          t21 += v * b13;
          t22 += v * b14;
          t23 += v * b15;
          v = a[9];
          t9 += v * b0;
          t10 += v * b1;
          t11 += v * b2;
          t12 += v * b3;
          t13 += v * b4;
          t14 += v * b5;
          t15 += v * b6;
          t16 += v * b7;
          t17 += v * b8;
          t18 += v * b9;
          t19 += v * b10;
          t20 += v * b11;
          t21 += v * b12;
          t22 += v * b13;
          t23 += v * b14;
          t24 += v * b15;
          v = a[10];
          t10 += v * b0;
          t11 += v * b1;
          t12 += v * b2;
          t13 += v * b3;
          t14 += v * b4;
          t15 += v * b5;
          t16 += v * b6;
          t17 += v * b7;
          t18 += v * b8;
          t19 += v * b9;
          t20 += v * b10;
          t21 += v * b11;
          t22 += v * b12;
          t23 += v * b13;
          t24 += v * b14;
          t25 += v * b15;
          v = a[11];
          t11 += v * b0;
          t12 += v * b1;
          t13 += v * b2;
          t14 += v * b3;
          t15 += v * b4;
          t16 += v * b5;
          t17 += v * b6;
          t18 += v * b7;
          t19 += v * b8;
          t20 += v * b9;
          t21 += v * b10;
          t22 += v * b11;
          t23 += v * b12;
          t24 += v * b13;
          t25 += v * b14;
          t26 += v * b15;
          v = a[12];
          t12 += v * b0;
          t13 += v * b1;
          t14 += v * b2;
          t15 += v * b3;
          t16 += v * b4;
          t17 += v * b5;
          t18 += v * b6;
          t19 += v * b7;
          t20 += v * b8;
          t21 += v * b9;
          t22 += v * b10;
          t23 += v * b11;
          t24 += v * b12;
          t25 += v * b13;
          t26 += v * b14;
          t27 += v * b15;
          v = a[13];
          t13 += v * b0;
          t14 += v * b1;
          t15 += v * b2;
          t16 += v * b3;
          t17 += v * b4;
          t18 += v * b5;
          t19 += v * b6;
          t20 += v * b7;
          t21 += v * b8;
          t22 += v * b9;
          t23 += v * b10;
          t24 += v * b11;
          t25 += v * b12;
          t26 += v * b13;
          t27 += v * b14;
          t28 += v * b15;
          v = a[14];
          t14 += v * b0;
          t15 += v * b1;
          t16 += v * b2;
          t17 += v * b3;
          t18 += v * b4;
          t19 += v * b5;
          t20 += v * b6;
          t21 += v * b7;
          t22 += v * b8;
          t23 += v * b9;
          t24 += v * b10;
          t25 += v * b11;
          t26 += v * b12;
          t27 += v * b13;
          t28 += v * b14;
          t29 += v * b15;
          v = a[15];
          t15 += v * b0;
          t16 += v * b1;
          t17 += v * b2;
          t18 += v * b3;
          t19 += v * b4;
          t20 += v * b5;
          t21 += v * b6;
          t22 += v * b7;
          t23 += v * b8;
          t24 += v * b9;
          t25 += v * b10;
          t26 += v * b11;
          t27 += v * b12;
          t28 += v * b13;
          t29 += v * b14;
          t30 += v * b15;
          t0 += 38 * t16;
          t1 += 38 * t17;
          t2 += 38 * t18;
          t3 += 38 * t19;
          t4 += 38 * t20;
          t5 += 38 * t21;
          t6 += 38 * t22;
          t7 += 38 * t23;
          t8 += 38 * t24;
          t9 += 38 * t25;
          t10 += 38 * t26;
          t11 += 38 * t27;
          t12 += 38 * t28;
          t13 += 38 * t29;
          t14 += 38 * t30;
          c = 1;
          v = t0 + c + 65535;
          c = Math.floor(v / 65536);
          t0 = v - c * 65536;
          v = t1 + c + 65535;
          c = Math.floor(v / 65536);
          t1 = v - c * 65536;
          v = t2 + c + 65535;
          c = Math.floor(v / 65536);
          t2 = v - c * 65536;
          v = t3 + c + 65535;
          c = Math.floor(v / 65536);
          t3 = v - c * 65536;
          v = t4 + c + 65535;
          c = Math.floor(v / 65536);
          t4 = v - c * 65536;
          v = t5 + c + 65535;
          c = Math.floor(v / 65536);
          t5 = v - c * 65536;
          v = t6 + c + 65535;
          c = Math.floor(v / 65536);
          t6 = v - c * 65536;
          v = t7 + c + 65535;
          c = Math.floor(v / 65536);
          t7 = v - c * 65536;
          v = t8 + c + 65535;
          c = Math.floor(v / 65536);
          t8 = v - c * 65536;
          v = t9 + c + 65535;
          c = Math.floor(v / 65536);
          t9 = v - c * 65536;
          v = t10 + c + 65535;
          c = Math.floor(v / 65536);
          t10 = v - c * 65536;
          v = t11 + c + 65535;
          c = Math.floor(v / 65536);
          t11 = v - c * 65536;
          v = t12 + c + 65535;
          c = Math.floor(v / 65536);
          t12 = v - c * 65536;
          v = t13 + c + 65535;
          c = Math.floor(v / 65536);
          t13 = v - c * 65536;
          v = t14 + c + 65535;
          c = Math.floor(v / 65536);
          t14 = v - c * 65536;
          v = t15 + c + 65535;
          c = Math.floor(v / 65536);
          t15 = v - c * 65536;
          t0 += c - 1 + 37 * (c - 1);
          c = 1;
          v = t0 + c + 65535;
          c = Math.floor(v / 65536);
          t0 = v - c * 65536;
          v = t1 + c + 65535;
          c = Math.floor(v / 65536);
          t1 = v - c * 65536;
          v = t2 + c + 65535;
          c = Math.floor(v / 65536);
          t2 = v - c * 65536;
          v = t3 + c + 65535;
          c = Math.floor(v / 65536);
          t3 = v - c * 65536;
          v = t4 + c + 65535;
          c = Math.floor(v / 65536);
          t4 = v - c * 65536;
          v = t5 + c + 65535;
          c = Math.floor(v / 65536);
          t5 = v - c * 65536;
          v = t6 + c + 65535;
          c = Math.floor(v / 65536);
          t6 = v - c * 65536;
          v = t7 + c + 65535;
          c = Math.floor(v / 65536);
          t7 = v - c * 65536;
          v = t8 + c + 65535;
          c = Math.floor(v / 65536);
          t8 = v - c * 65536;
          v = t9 + c + 65535;
          c = Math.floor(v / 65536);
          t9 = v - c * 65536;
          v = t10 + c + 65535;
          c = Math.floor(v / 65536);
          t10 = v - c * 65536;
          v = t11 + c + 65535;
          c = Math.floor(v / 65536);
          t11 = v - c * 65536;
          v = t12 + c + 65535;
          c = Math.floor(v / 65536);
          t12 = v - c * 65536;
          v = t13 + c + 65535;
          c = Math.floor(v / 65536);
          t13 = v - c * 65536;
          v = t14 + c + 65535;
          c = Math.floor(v / 65536);
          t14 = v - c * 65536;
          v = t15 + c + 65535;
          c = Math.floor(v / 65536);
          t15 = v - c * 65536;
          t0 += c - 1 + 37 * (c - 1);
          o[0] = t0;
          o[1] = t1;
          o[2] = t2;
          o[3] = t3;
          o[4] = t4;
          o[5] = t5;
          o[6] = t6;
          o[7] = t7;
          o[8] = t8;
          o[9] = t9;
          o[10] = t10;
          o[11] = t11;
          o[12] = t12;
          o[13] = t13;
          o[14] = t14;
          o[15] = t15;
        }
        function S(o, a) {
          M(o, a, a);
        }
        function inv25519(o, i) {
          var c = gf();
          var a;
          for (a = 0; a < 16; a++) c[a] = i[a];
          for (a = 253; a >= 0; a--) {
            S(c, c);
            if (a !== 2 && a !== 4) M(c, c, i);
          }
          for (a = 0; a < 16; a++) o[a] = c[a];
        }
        function pow2523(o, i) {
          var c = gf();
          var a;
          for (a = 0; a < 16; a++) c[a] = i[a];
          for (a = 250; a >= 0; a--) {
            S(c, c);
            if (a !== 1) M(c, c, i);
          }
          for (a = 0; a < 16; a++) o[a] = c[a];
        }
        function crypto_scalarmult(q, n, p) {
          var z = new Uint8Array(32);
          var x = new Float64Array(80), r, i;
          var a = gf(), b = gf(), c = gf(), d = gf(), e = gf(), f = gf();
          for (i = 0; i < 31; i++) z[i] = n[i];
          z[31] = n[31] & 127 | 64;
          z[0] &= 248;
          unpack25519(x, p);
          for (i = 0; i < 16; i++) {
            b[i] = x[i];
            d[i] = a[i] = c[i] = 0;
          }
          a[0] = d[0] = 1;
          for (i = 254; i >= 0; --i) {
            r = z[i >>> 3] >>> (i & 7) & 1;
            sel25519(a, b, r);
            sel25519(c, d, r);
            A(e, a, c);
            Z(a, a, c);
            A(c, b, d);
            Z(b, b, d);
            S(d, e);
            S(f, a);
            M(a, c, a);
            M(c, b, e);
            A(e, a, c);
            Z(a, a, c);
            S(b, a);
            Z(c, d, f);
            M(a, c, _121665);
            A(a, a, d);
            M(c, c, a);
            M(a, d, f);
            M(d, b, x);
            S(b, e);
            sel25519(a, b, r);
            sel25519(c, d, r);
          }
          for (i = 0; i < 16; i++) {
            x[i + 16] = a[i];
            x[i + 32] = c[i];
            x[i + 48] = b[i];
            x[i + 64] = d[i];
          }
          var x32 = x.subarray(32);
          var x16 = x.subarray(16);
          inv25519(x32, x32);
          M(x16, x16, x32);
          pack25519(q, x16);
          return 0;
        }
        function crypto_scalarmult_base(q, n) {
          return crypto_scalarmult(q, n, _9);
        }
        function crypto_box_keypair(y, x) {
          randombytes(x, 32);
          return crypto_scalarmult_base(y, x);
        }
        function crypto_box_beforenm(k, y, x) {
          var s = new Uint8Array(32);
          crypto_scalarmult(s, x, y);
          return crypto_core_hsalsa20(k, _0, s, sigma);
        }
        var crypto_box_afternm = crypto_secretbox;
        var crypto_box_open_afternm = crypto_secretbox_open;
        function crypto_box(c, m, d, n, y, x) {
          var k = new Uint8Array(32);
          crypto_box_beforenm(k, y, x);
          return crypto_box_afternm(c, m, d, n, k);
        }
        function crypto_box_open(m, c, d, n, y, x) {
          var k = new Uint8Array(32);
          crypto_box_beforenm(k, y, x);
          return crypto_box_open_afternm(m, c, d, n, k);
        }
        var K = [
          1116352408,
          3609767458,
          1899447441,
          602891725,
          3049323471,
          3964484399,
          3921009573,
          2173295548,
          961987163,
          4081628472,
          1508970993,
          3053834265,
          2453635748,
          2937671579,
          2870763221,
          3664609560,
          3624381080,
          2734883394,
          310598401,
          1164996542,
          607225278,
          1323610764,
          1426881987,
          3590304994,
          1925078388,
          4068182383,
          2162078206,
          991336113,
          2614888103,
          633803317,
          3248222580,
          3479774868,
          3835390401,
          2666613458,
          4022224774,
          944711139,
          264347078,
          2341262773,
          604807628,
          2007800933,
          770255983,
          1495990901,
          1249150122,
          1856431235,
          1555081692,
          3175218132,
          1996064986,
          2198950837,
          2554220882,
          3999719339,
          2821834349,
          766784016,
          2952996808,
          2566594879,
          3210313671,
          3203337956,
          3336571891,
          1034457026,
          3584528711,
          2466948901,
          113926993,
          3758326383,
          338241895,
          168717936,
          666307205,
          1188179964,
          773529912,
          1546045734,
          1294757372,
          1522805485,
          1396182291,
          2643833823,
          1695183700,
          2343527390,
          1986661051,
          1014477480,
          2177026350,
          1206759142,
          2456956037,
          344077627,
          2730485921,
          1290863460,
          2820302411,
          3158454273,
          3259730800,
          3505952657,
          3345764771,
          106217008,
          3516065817,
          3606008344,
          3600352804,
          1432725776,
          4094571909,
          1467031594,
          275423344,
          851169720,
          430227734,
          3100823752,
          506948616,
          1363258195,
          659060556,
          3750685593,
          883997877,
          3785050280,
          958139571,
          3318307427,
          1322822218,
          3812723403,
          1537002063,
          2003034995,
          1747873779,
          3602036899,
          1955562222,
          1575990012,
          2024104815,
          1125592928,
          2227730452,
          2716904306,
          2361852424,
          442776044,
          2428436474,
          593698344,
          2756734187,
          3733110249,
          3204031479,
          2999351573,
          3329325298,
          3815920427,
          3391569614,
          3928383900,
          3515267271,
          566280711,
          3940187606,
          3454069534,
          4118630271,
          4000239992,
          116418474,
          1914138554,
          174292421,
          2731055270,
          289380356,
          3203993006,
          460393269,
          320620315,
          685471733,
          587496836,
          852142971,
          1086792851,
          1017036298,
          365543100,
          1126000580,
          2618297676,
          1288033470,
          3409855158,
          1501505948,
          4234509866,
          1607167915,
          987167468,
          1816402316,
          1246189591
        ];
        function crypto_hashblocks_hl(hh, hl, m, n) {
          var wh = new Int32Array(16), wl = new Int32Array(16), bh0, bh1, bh2, bh3, bh4, bh5, bh6, bh7, bl0, bl1, bl2, bl3, bl4, bl5, bl6, bl7, th, tl, i, j, h, l, a, b, c, d;
          var ah0 = hh[0], ah1 = hh[1], ah2 = hh[2], ah3 = hh[3], ah4 = hh[4], ah5 = hh[5], ah6 = hh[6], ah7 = hh[7], al0 = hl[0], al1 = hl[1], al2 = hl[2], al3 = hl[3], al4 = hl[4], al5 = hl[5], al6 = hl[6], al7 = hl[7];
          var pos = 0;
          while (n >= 128) {
            for (i = 0; i < 16; i++) {
              j = 8 * i + pos;
              wh[i] = m[j + 0] << 24 | m[j + 1] << 16 | m[j + 2] << 8 | m[j + 3];
              wl[i] = m[j + 4] << 24 | m[j + 5] << 16 | m[j + 6] << 8 | m[j + 7];
            }
            for (i = 0; i < 80; i++) {
              bh0 = ah0;
              bh1 = ah1;
              bh2 = ah2;
              bh3 = ah3;
              bh4 = ah4;
              bh5 = ah5;
              bh6 = ah6;
              bh7 = ah7;
              bl0 = al0;
              bl1 = al1;
              bl2 = al2;
              bl3 = al3;
              bl4 = al4;
              bl5 = al5;
              bl6 = al6;
              bl7 = al7;
              h = ah7;
              l = al7;
              a = l & 65535;
              b = l >>> 16;
              c = h & 65535;
              d = h >>> 16;
              h = (ah4 >>> 14 | al4 << 32 - 14) ^ (ah4 >>> 18 | al4 << 32 - 18) ^ (al4 >>> 41 - 32 | ah4 << 32 - (41 - 32));
              l = (al4 >>> 14 | ah4 << 32 - 14) ^ (al4 >>> 18 | ah4 << 32 - 18) ^ (ah4 >>> 41 - 32 | al4 << 32 - (41 - 32));
              a += l & 65535;
              b += l >>> 16;
              c += h & 65535;
              d += h >>> 16;
              h = ah4 & ah5 ^ ~ah4 & ah6;
              l = al4 & al5 ^ ~al4 & al6;
              a += l & 65535;
              b += l >>> 16;
              c += h & 65535;
              d += h >>> 16;
              h = K[i * 2];
              l = K[i * 2 + 1];
              a += l & 65535;
              b += l >>> 16;
              c += h & 65535;
              d += h >>> 16;
              h = wh[i % 16];
              l = wl[i % 16];
              a += l & 65535;
              b += l >>> 16;
              c += h & 65535;
              d += h >>> 16;
              b += a >>> 16;
              c += b >>> 16;
              d += c >>> 16;
              th = c & 65535 | d << 16;
              tl = a & 65535 | b << 16;
              h = th;
              l = tl;
              a = l & 65535;
              b = l >>> 16;
              c = h & 65535;
              d = h >>> 16;
              h = (ah0 >>> 28 | al0 << 32 - 28) ^ (al0 >>> 34 - 32 | ah0 << 32 - (34 - 32)) ^ (al0 >>> 39 - 32 | ah0 << 32 - (39 - 32));
              l = (al0 >>> 28 | ah0 << 32 - 28) ^ (ah0 >>> 34 - 32 | al0 << 32 - (34 - 32)) ^ (ah0 >>> 39 - 32 | al0 << 32 - (39 - 32));
              a += l & 65535;
              b += l >>> 16;
              c += h & 65535;
              d += h >>> 16;
              h = ah0 & ah1 ^ ah0 & ah2 ^ ah1 & ah2;
              l = al0 & al1 ^ al0 & al2 ^ al1 & al2;
              a += l & 65535;
              b += l >>> 16;
              c += h & 65535;
              d += h >>> 16;
              b += a >>> 16;
              c += b >>> 16;
              d += c >>> 16;
              bh7 = c & 65535 | d << 16;
              bl7 = a & 65535 | b << 16;
              h = bh3;
              l = bl3;
              a = l & 65535;
              b = l >>> 16;
              c = h & 65535;
              d = h >>> 16;
              h = th;
              l = tl;
              a += l & 65535;
              b += l >>> 16;
              c += h & 65535;
              d += h >>> 16;
              b += a >>> 16;
              c += b >>> 16;
              d += c >>> 16;
              bh3 = c & 65535 | d << 16;
              bl3 = a & 65535 | b << 16;
              ah1 = bh0;
              ah2 = bh1;
              ah3 = bh2;
              ah4 = bh3;
              ah5 = bh4;
              ah6 = bh5;
              ah7 = bh6;
              ah0 = bh7;
              al1 = bl0;
              al2 = bl1;
              al3 = bl2;
              al4 = bl3;
              al5 = bl4;
              al6 = bl5;
              al7 = bl6;
              al0 = bl7;
              if (i % 16 === 15) {
                for (j = 0; j < 16; j++) {
                  h = wh[j];
                  l = wl[j];
                  a = l & 65535;
                  b = l >>> 16;
                  c = h & 65535;
                  d = h >>> 16;
                  h = wh[(j + 9) % 16];
                  l = wl[(j + 9) % 16];
                  a += l & 65535;
                  b += l >>> 16;
                  c += h & 65535;
                  d += h >>> 16;
                  th = wh[(j + 1) % 16];
                  tl = wl[(j + 1) % 16];
                  h = (th >>> 1 | tl << 32 - 1) ^ (th >>> 8 | tl << 32 - 8) ^ th >>> 7;
                  l = (tl >>> 1 | th << 32 - 1) ^ (tl >>> 8 | th << 32 - 8) ^ (tl >>> 7 | th << 32 - 7);
                  a += l & 65535;
                  b += l >>> 16;
                  c += h & 65535;
                  d += h >>> 16;
                  th = wh[(j + 14) % 16];
                  tl = wl[(j + 14) % 16];
                  h = (th >>> 19 | tl << 32 - 19) ^ (tl >>> 61 - 32 | th << 32 - (61 - 32)) ^ th >>> 6;
                  l = (tl >>> 19 | th << 32 - 19) ^ (th >>> 61 - 32 | tl << 32 - (61 - 32)) ^ (tl >>> 6 | th << 32 - 6);
                  a += l & 65535;
                  b += l >>> 16;
                  c += h & 65535;
                  d += h >>> 16;
                  b += a >>> 16;
                  c += b >>> 16;
                  d += c >>> 16;
                  wh[j] = c & 65535 | d << 16;
                  wl[j] = a & 65535 | b << 16;
                }
              }
            }
            h = ah0;
            l = al0;
            a = l & 65535;
            b = l >>> 16;
            c = h & 65535;
            d = h >>> 16;
            h = hh[0];
            l = hl[0];
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            b += a >>> 16;
            c += b >>> 16;
            d += c >>> 16;
            hh[0] = ah0 = c & 65535 | d << 16;
            hl[0] = al0 = a & 65535 | b << 16;
            h = ah1;
            l = al1;
            a = l & 65535;
            b = l >>> 16;
            c = h & 65535;
            d = h >>> 16;
            h = hh[1];
            l = hl[1];
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            b += a >>> 16;
            c += b >>> 16;
            d += c >>> 16;
            hh[1] = ah1 = c & 65535 | d << 16;
            hl[1] = al1 = a & 65535 | b << 16;
            h = ah2;
            l = al2;
            a = l & 65535;
            b = l >>> 16;
            c = h & 65535;
            d = h >>> 16;
            h = hh[2];
            l = hl[2];
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            b += a >>> 16;
            c += b >>> 16;
            d += c >>> 16;
            hh[2] = ah2 = c & 65535 | d << 16;
            hl[2] = al2 = a & 65535 | b << 16;
            h = ah3;
            l = al3;
            a = l & 65535;
            b = l >>> 16;
            c = h & 65535;
            d = h >>> 16;
            h = hh[3];
            l = hl[3];
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            b += a >>> 16;
            c += b >>> 16;
            d += c >>> 16;
            hh[3] = ah3 = c & 65535 | d << 16;
            hl[3] = al3 = a & 65535 | b << 16;
            h = ah4;
            l = al4;
            a = l & 65535;
            b = l >>> 16;
            c = h & 65535;
            d = h >>> 16;
            h = hh[4];
            l = hl[4];
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            b += a >>> 16;
            c += b >>> 16;
            d += c >>> 16;
            hh[4] = ah4 = c & 65535 | d << 16;
            hl[4] = al4 = a & 65535 | b << 16;
            h = ah5;
            l = al5;
            a = l & 65535;
            b = l >>> 16;
            c = h & 65535;
            d = h >>> 16;
            h = hh[5];
            l = hl[5];
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            b += a >>> 16;
            c += b >>> 16;
            d += c >>> 16;
            hh[5] = ah5 = c & 65535 | d << 16;
            hl[5] = al5 = a & 65535 | b << 16;
            h = ah6;
            l = al6;
            a = l & 65535;
            b = l >>> 16;
            c = h & 65535;
            d = h >>> 16;
            h = hh[6];
            l = hl[6];
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            b += a >>> 16;
            c += b >>> 16;
            d += c >>> 16;
            hh[6] = ah6 = c & 65535 | d << 16;
            hl[6] = al6 = a & 65535 | b << 16;
            h = ah7;
            l = al7;
            a = l & 65535;
            b = l >>> 16;
            c = h & 65535;
            d = h >>> 16;
            h = hh[7];
            l = hl[7];
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            b += a >>> 16;
            c += b >>> 16;
            d += c >>> 16;
            hh[7] = ah7 = c & 65535 | d << 16;
            hl[7] = al7 = a & 65535 | b << 16;
            pos += 128;
            n -= 128;
          }
          return n;
        }
        function crypto_hash(out2, m, n) {
          var hh = new Int32Array(8), hl = new Int32Array(8), x = new Uint8Array(256), i, b = n;
          hh[0] = 1779033703;
          hh[1] = 3144134277;
          hh[2] = 1013904242;
          hh[3] = 2773480762;
          hh[4] = 1359893119;
          hh[5] = 2600822924;
          hh[6] = 528734635;
          hh[7] = 1541459225;
          hl[0] = 4089235720;
          hl[1] = 2227873595;
          hl[2] = 4271175723;
          hl[3] = 1595750129;
          hl[4] = 2917565137;
          hl[5] = 725511199;
          hl[6] = 4215389547;
          hl[7] = 327033209;
          crypto_hashblocks_hl(hh, hl, m, n);
          n %= 128;
          for (i = 0; i < n; i++) x[i] = m[b - n + i];
          x[n] = 128;
          n = 256 - 128 * (n < 112 ? 1 : 0);
          x[n - 9] = 0;
          ts64(x, n - 8, b / 536870912 | 0, b << 3);
          crypto_hashblocks_hl(hh, hl, x, n);
          for (i = 0; i < 8; i++) ts64(out2, 8 * i, hh[i], hl[i]);
          return 0;
        }
        function add(p, q) {
          var a = gf(), b = gf(), c = gf(), d = gf(), e = gf(), f = gf(), g = gf(), h = gf(), t = gf();
          Z(a, p[1], p[0]);
          Z(t, q[1], q[0]);
          M(a, a, t);
          A(b, p[0], p[1]);
          A(t, q[0], q[1]);
          M(b, b, t);
          M(c, p[3], q[3]);
          M(c, c, D2);
          M(d, p[2], q[2]);
          A(d, d, d);
          Z(e, b, a);
          Z(f, d, c);
          A(g, d, c);
          A(h, b, a);
          M(p[0], e, f);
          M(p[1], h, g);
          M(p[2], g, f);
          M(p[3], e, h);
        }
        function cswap(p, q, b) {
          var i;
          for (i = 0; i < 4; i++) {
            sel25519(p[i], q[i], b);
          }
        }
        function pack(r, p) {
          var tx = gf(), ty = gf(), zi = gf();
          inv25519(zi, p[2]);
          M(tx, p[0], zi);
          M(ty, p[1], zi);
          pack25519(r, ty);
          r[31] ^= par25519(tx) << 7;
        }
        function scalarmult(p, q, s) {
          var b, i;
          set25519(p[0], gf0);
          set25519(p[1], gf1);
          set25519(p[2], gf1);
          set25519(p[3], gf0);
          for (i = 255; i >= 0; --i) {
            b = s[i / 8 | 0] >> (i & 7) & 1;
            cswap(p, q, b);
            add(q, p);
            add(p, p);
            cswap(p, q, b);
          }
        }
        function scalarbase(p, s) {
          var q = [gf(), gf(), gf(), gf()];
          set25519(q[0], X);
          set25519(q[1], Y);
          set25519(q[2], gf1);
          M(q[3], X, Y);
          scalarmult(p, q, s);
        }
        function crypto_sign_keypair(pk, sk, seeded) {
          var d = new Uint8Array(64);
          var p = [gf(), gf(), gf(), gf()];
          var i;
          if (!seeded) randombytes(sk, 32);
          crypto_hash(d, sk, 32);
          d[0] &= 248;
          d[31] &= 127;
          d[31] |= 64;
          scalarbase(p, d);
          pack(pk, p);
          for (i = 0; i < 32; i++) sk[i + 32] = pk[i];
          return 0;
        }
        var L = new Float64Array([237, 211, 245, 92, 26, 99, 18, 88, 214, 156, 247, 162, 222, 249, 222, 20, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 16]);
        function modL(r, x) {
          var carry, i, j, k;
          for (i = 63; i >= 32; --i) {
            carry = 0;
            for (j = i - 32, k = i - 12; j < k; ++j) {
              x[j] += carry - 16 * x[i] * L[j - (i - 32)];
              carry = Math.floor((x[j] + 128) / 256);
              x[j] -= carry * 256;
            }
            x[j] += carry;
            x[i] = 0;
          }
          carry = 0;
          for (j = 0; j < 32; j++) {
            x[j] += carry - (x[31] >> 4) * L[j];
            carry = x[j] >> 8;
            x[j] &= 255;
          }
          for (j = 0; j < 32; j++) x[j] -= carry * L[j];
          for (i = 0; i < 32; i++) {
            x[i + 1] += x[i] >> 8;
            r[i] = x[i] & 255;
          }
        }
        function reduce(r) {
          var x = new Float64Array(64), i;
          for (i = 0; i < 64; i++) x[i] = r[i];
          for (i = 0; i < 64; i++) r[i] = 0;
          modL(r, x);
        }
        function crypto_sign(sm, m, n, sk) {
          var d = new Uint8Array(64), h = new Uint8Array(64), r = new Uint8Array(64);
          var i, j, x = new Float64Array(64);
          var p = [gf(), gf(), gf(), gf()];
          crypto_hash(d, sk, 32);
          d[0] &= 248;
          d[31] &= 127;
          d[31] |= 64;
          var smlen = n + 64;
          for (i = 0; i < n; i++) sm[64 + i] = m[i];
          for (i = 0; i < 32; i++) sm[32 + i] = d[32 + i];
          crypto_hash(r, sm.subarray(32), n + 32);
          reduce(r);
          scalarbase(p, r);
          pack(sm, p);
          for (i = 32; i < 64; i++) sm[i] = sk[i];
          crypto_hash(h, sm, n + 64);
          reduce(h);
          for (i = 0; i < 64; i++) x[i] = 0;
          for (i = 0; i < 32; i++) x[i] = r[i];
          for (i = 0; i < 32; i++) {
            for (j = 0; j < 32; j++) {
              x[i + j] += h[i] * d[j];
            }
          }
          modL(sm.subarray(32), x);
          return smlen;
        }
        function unpackneg(r, p) {
          var t = gf(), chk = gf(), num = gf(), den = gf(), den2 = gf(), den4 = gf(), den6 = gf();
          set25519(r[2], gf1);
          unpack25519(r[1], p);
          S(num, r[1]);
          M(den, num, D);
          Z(num, num, r[2]);
          A(den, r[2], den);
          S(den2, den);
          S(den4, den2);
          M(den6, den4, den2);
          M(t, den6, num);
          M(t, t, den);
          pow2523(t, t);
          M(t, t, num);
          M(t, t, den);
          M(t, t, den);
          M(r[0], t, den);
          S(chk, r[0]);
          M(chk, chk, den);
          if (neq25519(chk, num)) M(r[0], r[0], I);
          S(chk, r[0]);
          M(chk, chk, den);
          if (neq25519(chk, num)) return -1;
          if (par25519(r[0]) === p[31] >> 7) Z(r[0], gf0, r[0]);
          M(r[3], r[0], r[1]);
          return 0;
        }
        function crypto_sign_open(m, sm, n, pk) {
          var i;
          var t = new Uint8Array(32), h = new Uint8Array(64);
          var p = [gf(), gf(), gf(), gf()], q = [gf(), gf(), gf(), gf()];
          if (n < 64) return -1;
          if (unpackneg(q, pk)) return -1;
          for (i = 0; i < n; i++) m[i] = sm[i];
          for (i = 0; i < 32; i++) m[i + 32] = pk[i];
          crypto_hash(h, m, n);
          reduce(h);
          scalarmult(p, q, h);
          scalarbase(q, sm.subarray(32));
          add(p, q);
          pack(t, p);
          n -= 64;
          if (crypto_verify_32(sm, 0, t, 0)) {
            for (i = 0; i < n; i++) m[i] = 0;
            return -1;
          }
          for (i = 0; i < n; i++) m[i] = sm[i + 64];
          return n;
        }
        var crypto_secretbox_KEYBYTES = 32, crypto_secretbox_NONCEBYTES = 24, crypto_secretbox_ZEROBYTES = 32, crypto_secretbox_BOXZEROBYTES = 16, crypto_scalarmult_BYTES = 32, crypto_scalarmult_SCALARBYTES = 32, crypto_box_PUBLICKEYBYTES = 32, crypto_box_SECRETKEYBYTES = 32, crypto_box_BEFORENMBYTES = 32, crypto_box_NONCEBYTES = crypto_secretbox_NONCEBYTES, crypto_box_ZEROBYTES = crypto_secretbox_ZEROBYTES, crypto_box_BOXZEROBYTES = crypto_secretbox_BOXZEROBYTES, crypto_sign_BYTES = 64, crypto_sign_PUBLICKEYBYTES = 32, crypto_sign_SECRETKEYBYTES = 64, crypto_sign_SEEDBYTES = 32, crypto_hash_BYTES = 64;
        nacl2.lowlevel = {
          crypto_core_hsalsa20,
          crypto_stream_xor,
          crypto_stream,
          crypto_stream_salsa20_xor,
          crypto_stream_salsa20,
          crypto_onetimeauth,
          crypto_onetimeauth_verify,
          crypto_verify_16,
          crypto_verify_32,
          crypto_secretbox,
          crypto_secretbox_open,
          crypto_scalarmult,
          crypto_scalarmult_base,
          crypto_box_beforenm,
          crypto_box_afternm,
          crypto_box,
          crypto_box_open,
          crypto_box_keypair,
          crypto_hash,
          crypto_sign,
          crypto_sign_keypair,
          crypto_sign_open,
          crypto_secretbox_KEYBYTES,
          crypto_secretbox_NONCEBYTES,
          crypto_secretbox_ZEROBYTES,
          crypto_secretbox_BOXZEROBYTES,
          crypto_scalarmult_BYTES,
          crypto_scalarmult_SCALARBYTES,
          crypto_box_PUBLICKEYBYTES,
          crypto_box_SECRETKEYBYTES,
          crypto_box_BEFORENMBYTES,
          crypto_box_NONCEBYTES,
          crypto_box_ZEROBYTES,
          crypto_box_BOXZEROBYTES,
          crypto_sign_BYTES,
          crypto_sign_PUBLICKEYBYTES,
          crypto_sign_SECRETKEYBYTES,
          crypto_sign_SEEDBYTES,
          crypto_hash_BYTES,
          gf,
          D,
          L,
          pack25519,
          unpack25519,
          M,
          A,
          S,
          Z,
          pow2523,
          add,
          set25519,
          modL,
          scalarmult,
          scalarbase
        };
        function checkLengths(k, n) {
          if (k.length !== crypto_secretbox_KEYBYTES) throw new Error("bad key size");
          if (n.length !== crypto_secretbox_NONCEBYTES) throw new Error("bad nonce size");
        }
        function checkBoxLengths(pk, sk) {
          if (pk.length !== crypto_box_PUBLICKEYBYTES) throw new Error("bad public key size");
          if (sk.length !== crypto_box_SECRETKEYBYTES) throw new Error("bad secret key size");
        }
        function checkArrayTypes() {
          for (var i = 0; i < arguments.length; i++) {
            if (!(arguments[i] instanceof Uint8Array))
              throw new TypeError("unexpected type, use Uint8Array");
          }
        }
        function cleanup(arr) {
          for (var i = 0; i < arr.length; i++) arr[i] = 0;
        }
        nacl2.randomBytes = function(n) {
          var b = new Uint8Array(n);
          randombytes(b, n);
          return b;
        };
        nacl2.secretbox = function(msg, nonce, key) {
          checkArrayTypes(msg, nonce, key);
          checkLengths(key, nonce);
          var m = new Uint8Array(crypto_secretbox_ZEROBYTES + msg.length);
          var c = new Uint8Array(m.length);
          for (var i = 0; i < msg.length; i++) m[i + crypto_secretbox_ZEROBYTES] = msg[i];
          crypto_secretbox(c, m, m.length, nonce, key);
          return c.subarray(crypto_secretbox_BOXZEROBYTES);
        };
        nacl2.secretbox.open = function(box, nonce, key) {
          checkArrayTypes(box, nonce, key);
          checkLengths(key, nonce);
          var c = new Uint8Array(crypto_secretbox_BOXZEROBYTES + box.length);
          var m = new Uint8Array(c.length);
          for (var i = 0; i < box.length; i++) c[i + crypto_secretbox_BOXZEROBYTES] = box[i];
          if (c.length < 32) return null;
          if (crypto_secretbox_open(m, c, c.length, nonce, key) !== 0) return null;
          return m.subarray(crypto_secretbox_ZEROBYTES);
        };
        nacl2.secretbox.keyLength = crypto_secretbox_KEYBYTES;
        nacl2.secretbox.nonceLength = crypto_secretbox_NONCEBYTES;
        nacl2.secretbox.overheadLength = crypto_secretbox_BOXZEROBYTES;
        nacl2.scalarMult = function(n, p) {
          checkArrayTypes(n, p);
          if (n.length !== crypto_scalarmult_SCALARBYTES) throw new Error("bad n size");
          if (p.length !== crypto_scalarmult_BYTES) throw new Error("bad p size");
          var q = new Uint8Array(crypto_scalarmult_BYTES);
          crypto_scalarmult(q, n, p);
          return q;
        };
        nacl2.scalarMult.base = function(n) {
          checkArrayTypes(n);
          if (n.length !== crypto_scalarmult_SCALARBYTES) throw new Error("bad n size");
          var q = new Uint8Array(crypto_scalarmult_BYTES);
          crypto_scalarmult_base(q, n);
          return q;
        };
        nacl2.scalarMult.scalarLength = crypto_scalarmult_SCALARBYTES;
        nacl2.scalarMult.groupElementLength = crypto_scalarmult_BYTES;
        nacl2.box = function(msg, nonce, publicKey, secretKey) {
          var k = nacl2.box.before(publicKey, secretKey);
          return nacl2.secretbox(msg, nonce, k);
        };
        nacl2.box.before = function(publicKey, secretKey) {
          checkArrayTypes(publicKey, secretKey);
          checkBoxLengths(publicKey, secretKey);
          var k = new Uint8Array(crypto_box_BEFORENMBYTES);
          crypto_box_beforenm(k, publicKey, secretKey);
          return k;
        };
        nacl2.box.after = nacl2.secretbox;
        nacl2.box.open = function(msg, nonce, publicKey, secretKey) {
          var k = nacl2.box.before(publicKey, secretKey);
          return nacl2.secretbox.open(msg, nonce, k);
        };
        nacl2.box.open.after = nacl2.secretbox.open;
        nacl2.box.keyPair = function() {
          var pk = new Uint8Array(crypto_box_PUBLICKEYBYTES);
          var sk = new Uint8Array(crypto_box_SECRETKEYBYTES);
          crypto_box_keypair(pk, sk);
          return { publicKey: pk, secretKey: sk };
        };
        nacl2.box.keyPair.fromSecretKey = function(secretKey) {
          checkArrayTypes(secretKey);
          if (secretKey.length !== crypto_box_SECRETKEYBYTES)
            throw new Error("bad secret key size");
          var pk = new Uint8Array(crypto_box_PUBLICKEYBYTES);
          crypto_scalarmult_base(pk, secretKey);
          return { publicKey: pk, secretKey: new Uint8Array(secretKey) };
        };
        nacl2.box.publicKeyLength = crypto_box_PUBLICKEYBYTES;
        nacl2.box.secretKeyLength = crypto_box_SECRETKEYBYTES;
        nacl2.box.sharedKeyLength = crypto_box_BEFORENMBYTES;
        nacl2.box.nonceLength = crypto_box_NONCEBYTES;
        nacl2.box.overheadLength = nacl2.secretbox.overheadLength;
        nacl2.sign = function(msg, secretKey) {
          checkArrayTypes(msg, secretKey);
          if (secretKey.length !== crypto_sign_SECRETKEYBYTES)
            throw new Error("bad secret key size");
          var signedMsg = new Uint8Array(crypto_sign_BYTES + msg.length);
          crypto_sign(signedMsg, msg, msg.length, secretKey);
          return signedMsg;
        };
        nacl2.sign.open = function(signedMsg, publicKey) {
          checkArrayTypes(signedMsg, publicKey);
          if (publicKey.length !== crypto_sign_PUBLICKEYBYTES)
            throw new Error("bad public key size");
          var tmp = new Uint8Array(signedMsg.length);
          var mlen = crypto_sign_open(tmp, signedMsg, signedMsg.length, publicKey);
          if (mlen < 0) return null;
          var m = new Uint8Array(mlen);
          for (var i = 0; i < m.length; i++) m[i] = tmp[i];
          return m;
        };
        nacl2.sign.detached = function(msg, secretKey) {
          var signedMsg = nacl2.sign(msg, secretKey);
          var sig = new Uint8Array(crypto_sign_BYTES);
          for (var i = 0; i < sig.length; i++) sig[i] = signedMsg[i];
          return sig;
        };
        nacl2.sign.detached.verify = function(msg, sig, publicKey) {
          checkArrayTypes(msg, sig, publicKey);
          if (sig.length !== crypto_sign_BYTES)
            throw new Error("bad signature size");
          if (publicKey.length !== crypto_sign_PUBLICKEYBYTES)
            throw new Error("bad public key size");
          var sm = new Uint8Array(crypto_sign_BYTES + msg.length);
          var m = new Uint8Array(crypto_sign_BYTES + msg.length);
          var i;
          for (i = 0; i < crypto_sign_BYTES; i++) sm[i] = sig[i];
          for (i = 0; i < msg.length; i++) sm[i + crypto_sign_BYTES] = msg[i];
          return crypto_sign_open(m, sm, sm.length, publicKey) >= 0;
        };
        nacl2.sign.keyPair = function() {
          var pk = new Uint8Array(crypto_sign_PUBLICKEYBYTES);
          var sk = new Uint8Array(crypto_sign_SECRETKEYBYTES);
          crypto_sign_keypair(pk, sk);
          return { publicKey: pk, secretKey: sk };
        };
        nacl2.sign.keyPair.fromSecretKey = function(secretKey) {
          checkArrayTypes(secretKey);
          if (secretKey.length !== crypto_sign_SECRETKEYBYTES)
            throw new Error("bad secret key size");
          var pk = new Uint8Array(crypto_sign_PUBLICKEYBYTES);
          for (var i = 0; i < pk.length; i++) pk[i] = secretKey[32 + i];
          return { publicKey: pk, secretKey: new Uint8Array(secretKey) };
        };
        nacl2.sign.keyPair.fromSeed = function(seed) {
          checkArrayTypes(seed);
          if (seed.length !== crypto_sign_SEEDBYTES)
            throw new Error("bad seed size");
          var pk = new Uint8Array(crypto_sign_PUBLICKEYBYTES);
          var sk = new Uint8Array(crypto_sign_SECRETKEYBYTES);
          for (var i = 0; i < 32; i++) sk[i] = seed[i];
          crypto_sign_keypair(pk, sk, true);
          return { publicKey: pk, secretKey: sk };
        };
        nacl2.sign.publicKeyLength = crypto_sign_PUBLICKEYBYTES;
        nacl2.sign.secretKeyLength = crypto_sign_SECRETKEYBYTES;
        nacl2.sign.seedLength = crypto_sign_SEEDBYTES;
        nacl2.sign.signatureLength = crypto_sign_BYTES;
        nacl2.hash = function(msg) {
          checkArrayTypes(msg);
          var h = new Uint8Array(crypto_hash_BYTES);
          crypto_hash(h, msg, msg.length);
          return h;
        };
        nacl2.hash.hashLength = crypto_hash_BYTES;
        nacl2.verify = function(x, y) {
          checkArrayTypes(x, y);
          if (x.length === 0 || y.length === 0) return false;
          if (x.length !== y.length) return false;
          return vn(x, 0, y, 0, x.length) === 0 ? true : false;
        };
        nacl2.setPRNG = function(fn) {
          randombytes = fn;
        };
        (function() {
          var crypto = typeof self !== "undefined" ? self.crypto || self.msCrypto : null;
          if (crypto && crypto.getRandomValues) {
            var QUOTA = 65536;
            nacl2.setPRNG(function(x, n) {
              var i, v = new Uint8Array(n);
              for (i = 0; i < n; i += QUOTA) {
                crypto.getRandomValues(v.subarray(i, i + Math.min(n - i, QUOTA)));
              }
              for (i = 0; i < n; i++) x[i] = v[i];
              cleanup(v);
            });
          } else if (typeof __require !== "undefined") {
            crypto = require_crypto();
            if (crypto && crypto.randomBytes) {
              nacl2.setPRNG(function(x, n) {
                var i, v = crypto.randomBytes(n);
                for (i = 0; i < n; i++) x[i] = v[i];
                cleanup(v);
              });
            }
          }
        })();
      })(typeof module !== "undefined" && module.exports ? module.exports : self.nacl = self.nacl || {});
    }
  });

  // src/logger.ts
  var order = { debug: 10, info: 20, warn: 30, error: 40 };
  var envLevel = globalThis.process?.env?.LOG_LEVEL;
  var min = order[envLevel ?? "info"] ?? 20;
  var sinks = [];
  function addLogSink(s) {
    sinks.push(s);
  }
  function out(level, msg, extra) {
    if (order[level] < min) return;
    const line = `${(/* @__PURE__ */ new Date()).toISOString()} ${level.toUpperCase().padEnd(5)} ${msg}`;
    if (extra !== void 0) console.log(line, extra);
    else console.log(line);
    for (const s of sinks) s(level, msg);
  }
  var log = {
    debug: (m, e) => out("debug", m, e),
    info: (m, e) => out("info", m, e),
    warn: (m, e) => out("warn", m, e),
    error: (m, e) => out("error", m, e)
  };

  // src/configCore.ts
  function buildConfig(get) {
    function num(name, def) {
      const v = get(name);
      if (v === void 0 || v === "") return def;
      const n = Number(v);
      if (!Number.isFinite(n)) throw new Error(`Variable ${name} invalide: ${v}`);
      return n;
    }
    function bool(name, def) {
      const v = get(name);
      if (v === void 0 || v === "") return def;
      return ["1", "true", "yes", "oui"].includes(v.toLowerCase());
    }
    function str(name, def = "") {
      const v = get(name);
      return v === void 0 || v === "" ? def : v;
    }
    return {
      mode: str("MODE", "paper"),
      // ---------- Connexions ----------
      rpcUrl: str("RPC_URL", "https://api.mainnet-beta.solana.com"),
      /** URL d'envoi des transactions (peut être un endpoint Jito / Helius Sender). Par défaut = rpcUrl */
      sendUrl: str("SEND_URL", str("RPC_URL", "https://api.mainnet-beta.solana.com")),
      pumpPortalWs: str("PUMPPORTAL_WS", "wss://pumpportal.fun/api/data"),
      pumpPortalTradeUrl: str("PUMPPORTAL_TRADE_URL", "https://pumpportal.fun/api/trade-local"),
      /** Optionnelle. Certaines données (PumpSwap) peuvent nécessiter une clé côté PumpPortal. */
      pumpPortalApiKey: str("PUMPPORTAL_API_KEY"),
      /** Clé privée (base58) d'un wallet DÉDIÉ avec un petit solde. Jamais ta clé principale. */
      walletPrivateKey: str("WALLET_PRIVATE_KEY"),
      telegramToken: str("TELEGRAM_BOT_TOKEN"),
      /** Seul ce chat peut piloter le bot. */
      telegramChatId: str("TELEGRAM_CHAT_ID"),
      dataDir: str("DATA_DIR", "./data"),
      recordFeed: bool("RECORD_FEED", true),
      // ---------- Filtres anti-rug ----------
      safety: {
        requireMintRevoked: true,
        requireFreezeRevoked: true,
        /** SOL réels dans la courbe / le pool */
        minLiquiditySol: num("MIN_LIQUIDITY_SOL", 15),
        maxTop10Pct: num("MAX_TOP10_PCT", 30),
        maxDevPct: num("MAX_DEV_PCT", 7),
        maxTaxPct: num("MAX_TAX_PCT", 5),
        maxBundlePct: num("MAX_BUNDLE_PCT", 20),
        /** Nombre de wallets distincts (hors dev) ayant vendu avec succès = test de vente empirique */
        minDistinctSellers: num("MIN_DISTINCT_SELLERS", 3),
        /** Rejeter les devs qui ont lancé trop de tokens récemment (lanceurs en série) */
        maxDevLaunches24h: num("MAX_DEV_LAUNCHES_24H", 3),
        /** Recherche des wallets financés par la même source (coûteux en RPC) */
        deepBundleCheck: bool("DEEP_BUNDLE_CHECK", true),
        /** Durée de validité d'un résultat de contrôle avant de le refaire */
        recheckMs: num("SAFETY_RECHECK_MS", 6e4)
      },
      // ---------- Momentum ----------
      momentum: {
        windowMs: 5 * 6e4,
        /** Le volume 5 min actuel doit dépasser celui mesuré il y a `volumeLookbackMs` */
        volumeLookbackMs: num("VOLUME_LOOKBACK_MS", 6e4),
        minBuyerSellerRatio: num("MIN_BUYER_SELLER_RATIO", 1.5),
        minHolders: num("MIN_HOLDERS", 50),
        holdersLookbackMs: num("HOLDERS_LOOKBACK_MS", 12e4),
        candleMs: 6e4
      },
      // ---------- Entrée ----------
      entry: {
        maxTokenAgeMs: num("MAX_TOKEN_AGE_MIN", 30) * 6e4,
        pullbackMinPct: num("PULLBACK_MIN_PCT", 15),
        pullbackMaxPct: num("PULLBACK_MAX_PCT", 25),
        /** Rebond minimum depuis le creux du pullback pour confirmer la reprise */
        recoveryPct: num("RECOVERY_PCT", 5),
        maxPumpPct: num("MAX_PUMP_PCT", 100),
        /**
         * 'eligibility' : le +100 % se mesure depuis le prix au moment où le token est devenu éligible
         *                 (liquidité >= minimum). Recommandé, voir README.
         * 'launch'      : depuis le prix de lancement (incompatible avec 15 SOL de liquidité sur la courbe).
         */
        pumpReference: str("PUMP_REFERENCE", "eligibility"),
        slippagePct: num("SLIPPAGE_PCT", 12),
        priorityFeeSol: num("PRIORITY_FEE_SOL", 5e-4),
        jitoTipSol: num("JITO_TIP_SOL", 0)
      },
      // ---------- Sortie ----------
      exit: {
        stopLossPct: num("STOP_LOSS_PCT", 27),
        tp1Pct: num("TP1_PCT", 100),
        tp1SellFraction: 0.5,
        tp2Pct: num("TP2_PCT", 300),
        tp2SellFraction: 0.25,
        trailingPct: num("TRAILING_PCT", 30),
        timeStopMs: num("TIME_STOP_MIN", 18) * 6e4,
        timeStopMinGainPct: num("TIME_STOP_MIN_GAIN_PCT", 20),
        liquidityDropPct: num("LIQUIDITY_DROP_PCT", 20),
        /**
         * 'depth' : détecte un vrai retrait de liquidité (profondeur du pool sqrt(x*y) en baisse).
         *           Recommandé : sur une courbe x*y=k, les simples ventes font aussi baisser les SOL du pool.
         * 'raw'   : SOL dans le pool en baisse de plus de X %. Sur la courbe pump.fun, -20 % de SOL ≈ -15 % de prix,
         *           ce qui revient à un stop loss plus serré que STOP_LOSS_PCT.
         */
        liquidityDropMode: str("LIQUIDITY_DROP_MODE", "depth"),
        /** Un "gros holder" détient au moins ce % du supply */
        whalePct: num("WHALE_PCT", 2),
        /** ...et vend au moins cette fraction de sa position */
        whaleSellFraction: num("WHALE_SELL_FRACTION", 0.5),
        /** Sortie si plus aucune transaction depuis ce délai (prix non fiable) */
        staleMs: num("STALE_MS", 3 * 6e4),
        slippagePct: num("EXIT_SLIPPAGE_PCT", 15),
        emergencySlippagePct: num("EMERGENCY_SLIPPAGE_PCT", 25)
      },
      // ---------- Gestion du risque ----------
      risk: {
        /** Capital dédié en SOL (en paper : capital fictif). En live, le solde réel du wallet est utilisé s'il est plus petit. */
        capitalSol: num("CAPITAL_SOL", 10),
        riskPerTradePct: num("RISK_PER_TRADE_PCT", 0.75),
        maxOpenPositions: num("MAX_OPEN_POSITIONS", 5),
        dailyStopPct: num("DAILY_STOP_PCT", 5),
        maxConsecutiveLosses: num("MAX_CONSECUTIVE_LOSSES", 5),
        pauseAfterLossesMs: num("PAUSE_AFTER_LOSSES_MIN", 120) * 6e4,
        /** SOL laissé de côté pour payer les frais */
        feeReserveSol: num("FEE_RESERVE_SOL", 0.05)
      },
      // ---------- Simulation (paper) ----------
      paper: {
        /** Frais de la courbe pump.fun (approximatif, les frais du protocole évoluent) */
        curveFeePct: num("PAPER_CURVE_FEE_PCT", 1.25),
        /** Frais PumpPortal sur l'API trade-local */
        apiFeePct: num("PAPER_API_FEE_PCT", 0.5),
        /** Glissement défavorable supplémentaire : latence, MEV / sandwich */
        extraSlippagePct: num("PAPER_EXTRA_SLIPPAGE_PCT", 1.5),
        /** Probabilité qu'une transaction échoue (concurrence, slippage dépassé) */
        failRate: num("PAPER_FAIL_RATE", 0.1)
      },
      // ---------- Garde-fou avant le passage en live ----------
      liveGate: {
        enabled: bool("LIVE_GATE", true),
        minPaperTrades: num("LIVE_GATE_MIN_TRADES", 100)
      },
      // ---------- Surveillance ----------
      watch: {
        maxWatched: num("MAX_WATCHED", 300),
        /** Abandon d'un token s'il a moins de N transactions après `minActivityAfterMs` */
        minTradesEarly: num("MIN_TRADES_EARLY", 15),
        minActivityAfterMs: num("MIN_ACTIVITY_AFTER_MS", 4 * 6e4)
      }
    };
  }
  var PUMP_INITIAL_VSOL = 30;
  var PUMP_INITIAL_VTOKENS = 1073e6;
  var PUMP_TOTAL_SUPPLY = 1e9;

  // src/market/tokenState.ts
  var TokenState = class {
    constructor(ev, minLiquiditySol) {
      this.minLiquiditySol = minLiquiditySol;
      this.mint = ev.mint;
      this.creator = ev.creator;
      this.symbol = ev.symbol;
      this.name = ev.name;
      this.createdAt = ev.ts;
      this.bondingCurveKey = ev.bondingCurveKey;
      this.pool = ev.pool || "pump";
      this.vSol = ev.vSol || PUMP_INITIAL_VSOL;
      this.vTokens = ev.vTokens || PUMP_INITIAL_VTOKENS;
      this.launchPrice = PUMP_INITIAL_VSOL / PUMP_INITIAL_VTOKENS;
      this.price = this.vSol / this.vTokens;
      this.lastTradeTs = ev.ts;
      if (ev.initialBuyTokens > 0) this.balances.set(ev.creator, ev.initialBuyTokens);
      this.earlySigs.set(ev.signature, ev.creator);
      this.pushCandle(ev.ts, this.price, ev.solAmount);
      this.holdersHistory.push({ ts: ev.ts, count: this.holderCount() });
      this.updateEligibility(ev.ts);
    }
    minLiquiditySol;
    mint;
    creator;
    symbol;
    name;
    createdAt;
    bondingCurveKey;
    pool;
    migrated = false;
    vSol;
    vTokens;
    price;
    launchPrice;
    lastTradeTs;
    /** false pour une position restaurée tant qu'aucune transaction n'a donné le prix */
    priceKnown = true;
    trades = [];
    balances = /* @__PURE__ */ new Map();
    candles = [];
    cumSol = 0;
    cumTokens = 0;
    holdersHistory = [];
    sellers = /* @__PURE__ */ new Set();
    /** Ventes par wallet depuis un instant donné (pour les sorties d'urgence) */
    sellLog = [];
    eligibleAt;
    eligiblePrice;
    /** Plus haut depuis l'éligibilité, et plus bas atteint depuis ce plus haut */
    swingHigh = 0;
    lowSinceHigh = 0;
    traded = false;
    // déjà acheté une fois -> on ne re-rentre pas
    /** signature -> wallet pour les premières transactions (détection des bundles par slot) */
    earlySigs = /* @__PURE__ */ new Map();
    /** SOL réels disponibles dans la courbe ou le pool */
    get liquiditySol() {
      return this.pool === "pump" ? Math.max(0, this.vSol - PUMP_INITIAL_VSOL) : this.vSol;
    }
    /** Profondeur du pool : sqrt(k). Constante sur la courbe ; ne baisse que si de la liquidité est retirée */
    get depth() {
      return Math.sqrt(this.vSol * this.vTokens);
    }
    ageMs(now) {
      return now - this.createdAt;
    }
    onTrade(t) {
      if (t.tokenAmount <= 0) return;
      if (t.pool && t.pool !== this.pool) {
        this.pool = t.pool;
        if (t.pool !== "pump") this.migrated = true;
      }
      if (t.vSol && t.vTokens) {
        this.vSol = t.vSol;
        this.vTokens = t.vTokens;
        this.price = t.vSol / t.vTokens;
      } else {
        this.price = t.solAmount / t.tokenAmount;
      }
      this.lastTradeTs = t.ts;
      this.priceKnown = true;
      if (this.earlySigs.size < 300) this.earlySigs.set(t.signature, t.trader);
      const before = this.balances.get(t.trader) ?? 0;
      if (t.newTokenBalance > 0) this.balances.set(t.trader, t.newTokenBalance);
      else this.balances.delete(t.trader);
      if (t.side === "sell") {
        if (t.trader !== this.creator) this.sellers.add(t.trader);
        this.sellLog.push({ ts: t.ts, trader: t.trader, tokens: t.tokenAmount, balanceBefore: before || t.tokenAmount + t.newTokenBalance });
      }
      this.trades.push({ ts: t.ts, trader: t.trader, side: t.side, sol: t.solAmount, tokens: t.tokenAmount, price: this.price });
      this.cumSol += t.solAmount;
      this.cumTokens += t.tokenAmount;
      this.pushCandle(t.ts, this.price, t.solAmount);
      const last = this.holdersHistory[this.holdersHistory.length - 1];
      const count = this.holderCount();
      if (!last || t.ts - last.ts >= 5e3) this.holdersHistory.push({ ts: t.ts, count });
      else last.count = count;
      this.updateEligibility(t.ts);
      this.updateSwing();
    }
    updateEligibility(ts) {
      if (this.eligibleAt === void 0 && this.liquiditySol >= this.minLiquiditySol) {
        this.eligibleAt = ts;
        this.eligiblePrice = this.price;
        this.swingHigh = this.price;
        this.lowSinceHigh = this.price;
      }
    }
    updateSwing() {
      if (this.eligibleAt === void 0) return;
      if (this.price > this.swingHigh) {
        this.swingHigh = this.price;
        this.lowSinceHigh = this.price;
      } else if (this.price < this.lowSinceHigh) {
        this.lowSinceHigh = this.price;
      }
    }
    pushCandle(ts, price, volSol) {
      const start2 = Math.floor(ts / 6e4) * 6e4;
      const c = this.candles[this.candles.length - 1];
      if (c && c.start === start2) {
        c.high = Math.max(c.high, price);
        c.low = Math.min(c.low, price);
        c.close = price;
        c.volSol += volSol;
      } else {
        const open = c ? c.close : price;
        this.candles.push({ start: start2, open, high: Math.max(open, price), low: Math.min(open, price), close: price, volSol });
      }
    }
    holderCount() {
      let n = 0;
      for (const b of this.balances.values()) if (b > 0) n++;
      return n;
    }
    holdersAt(ts) {
      let v = this.holdersHistory[0]?.count ?? 0;
      for (const h of this.holdersHistory) {
        if (h.ts > ts) break;
        v = h.count;
      }
      return v;
    }
    /** VWAP depuis le lancement = SOL échangés / tokens échangés */
    get vwap() {
      return this.cumTokens > 0 ? this.cumSol / this.cumTokens : this.price;
    }
    /** Volume (SOL) sur la fenêtre ]t - windowMs, t] */
    volume(t, windowMs) {
      let v = 0;
      for (let i = this.trades.length - 1; i >= 0; i--) {
        const tr = this.trades[i];
        if (tr.ts > t) continue;
        if (tr.ts <= t - windowMs) break;
        v += tr.sol;
      }
      return v;
    }
    /** Wallets acheteurs uniques / vendeurs uniques sur la fenêtre */
    buyerSellerRatio(t, windowMs) {
      const b = /* @__PURE__ */ new Set();
      const s = /* @__PURE__ */ new Set();
      for (let i = this.trades.length - 1; i >= 0; i--) {
        const tr = this.trades[i];
        if (tr.ts > t) continue;
        if (tr.ts <= t - windowMs) break;
        (tr.side === "buy" ? b : s).add(tr.trader);
      }
      const ratio = s.size === 0 ? b.size > 0 ? Infinity : 0 : b.size / s.size;
      return { buyers: b.size, sellers: s.size, ratio };
    }
    /** % du supply total détenu par un wallet (vu par le flux) */
    pctOfSupply(wallet) {
      return (this.balances.get(wallet) ?? 0) / PUMP_TOTAL_SUPPLY * 100;
    }
    /** Top N détenteurs vus dans le flux (hors pool, la courbe n'apparaît pas comme trader) */
    topHolders(n) {
      return [...this.balances.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map(([wallet, bal]) => ({ wallet, pct: bal / PUMP_TOTAL_SUPPLY * 100 }));
    }
    /** Dernière bougie clôturée avant `now` */
    lastClosedCandle(now) {
      const curStart = Math.floor(now / 6e4) * 6e4;
      for (let i = this.candles.length - 1; i >= 0; i--) if (this.candles[i].start < curStart) return this.candles[i];
      return void 0;
    }
    tradeCount() {
      return this.trades.length;
    }
  };

  // src/strategy/entry.ts
  function prefilter(s, now, cfg2) {
    const r = [];
    if (s.traded) r.push("d\xE9j\xE0 trad\xE9");
    if (s.ageMs(now) > cfg2.entry.maxTokenAgeMs) r.push("trop vieux");
    if (s.eligibleAt === void 0) r.push(`liquidit\xE9 < ${cfg2.safety.minLiquiditySol} SOL`);
    if (s.holderCount() < cfg2.momentum.minHolders) r.push(`holders < ${cfg2.momentum.minHolders}`);
    return r;
  }
  function evaluateEntry(s, safety, now, cfg2) {
    const reasons = prefilter(s, now, cfg2);
    const m = cfg2.momentum;
    const e = cfg2.entry;
    if (!safety) reasons.push("contr\xF4les anti-rug non faits");
    else if (!safety.ok) reasons.push(...safety.reasons.map((x) => `anti-rug: ${x}`));
    else if (now - safety.ts > cfg2.safety.recheckMs) reasons.push("contr\xF4les anti-rug p\xE9rim\xE9s");
    const vol = s.volume(now, m.windowMs);
    const volBefore = s.volume(now - m.volumeLookbackMs, m.windowMs);
    if (!(vol > volBefore)) reasons.push("volume 5 min pas en hausse");
    const bs = s.buyerSellerRatio(now, m.windowMs);
    if (bs.ratio < m.minBuyerSellerRatio) reasons.push(`ratio acheteurs/vendeurs ${bs.ratio.toFixed(2)} < ${m.minBuyerSellerRatio}`);
    const holders = s.holderCount();
    const holdersBefore = s.holdersAt(now - m.holdersLookbackMs);
    if (!(holders > holdersBefore)) reasons.push("holders pas en croissance");
    if (!(s.price > s.vwap)) reasons.push("prix sous le VWAP");
    const ref = e.pumpReference === "launch" ? s.launchPrice : s.eligiblePrice ?? s.launchPrice;
    const pumpPct = (s.price / ref - 1) * 100;
    if (pumpPct > e.maxPumpPct) reasons.push(`d\xE9j\xE0 +${pumpPct.toFixed(0)}% (> ${e.maxPumpPct}%)`);
    const pullbackPct = s.swingHigh > 0 ? (s.swingHigh - s.lowSinceHigh) / s.swingHigh * 100 : 0;
    const recoveryPct = s.lowSinceHigh > 0 ? (s.price / s.lowSinceHigh - 1) * 100 : 0;
    if (pullbackPct < e.pullbackMinPct) reasons.push(`pas de pullback (${pullbackPct.toFixed(1)}%)`);
    else if (pullbackPct > e.pullbackMaxPct) reasons.push(`pullback trop profond (${pullbackPct.toFixed(1)}%)`);
    else {
      if (recoveryPct < e.recoveryPct) reasons.push(`reprise insuffisante (+${recoveryPct.toFixed(1)}%)`);
      const lc = s.lastClosedCandle(now);
      if (lc && !(s.price > lc.close)) reasons.push("pas de reprise sur la bougie 1 min");
    }
    return {
      ok: reasons.length === 0,
      reasons,
      metrics: {
        ageMin: s.ageMs(now) / 6e4,
        liquiditySol: s.liquiditySol,
        vol5m: vol,
        vol5mBefore: volBefore,
        buyers: bs.buyers,
        sellers: bs.sellers,
        holders,
        holdersBefore,
        price: s.price,
        vwap: s.vwap,
        pumpPct,
        pullbackPct,
        recoveryPct
      }
    };
  }

  // src/strategy/exit.ts
  function evaluateExit(pos, s, now, cfg2, selfWallet) {
    if (pos.tokens <= 0 || pos.closing) return null;
    const x = cfg2.exit;
    const all = (reason2, emergency, detail) => ({ reason: reason2, tokens: pos.tokens, emergency, detail });
    if (s.pool !== pos.liqPool) {
      pos.liqPool = s.pool;
      pos.entryLiquiditySol = s.liquiditySol;
      pos.entryDepth = s.depth;
    }
    for (let i = s.sellLog.length - 1; i >= 0; i--) {
      const sl = s.sellLog[i];
      if (sl.ts <= pos.openedAt) break;
      if (sl.trader === selfWallet) continue;
      if (sl.trader === s.creator) return all("dev_sell", true, `le dev a vendu ${fmt(sl.tokens)} tokens`);
      const heldPct = sl.balanceBefore / 1e9 * 100;
      const isWhale = pos.whales.includes(sl.trader) || heldPct >= x.whalePct;
      if (isWhale && sl.balanceBefore > 0 && sl.tokens / sl.balanceBefore >= x.whaleSellFraction) {
        return all("whale_sell", true, `gros holder ${short(sl.trader)} (${heldPct.toFixed(1)}%) a vendu ${(sl.tokens / sl.balanceBefore * 100).toFixed(0)}%`);
      }
    }
    if (x.liquidityDropMode === "raw" && pos.entryLiquiditySol > 0) {
      const drop = (1 - s.liquiditySol / pos.entryLiquiditySol) * 100;
      if (drop > x.liquidityDropPct) return all("liquidity_drop", true, `liquidit\xE9 -${drop.toFixed(0)}%`);
    }
    if (x.liquidityDropMode === "depth" && pos.entryDepth > 0) {
      const drop = (1 - s.depth / pos.entryDepth) * 100;
      if (drop > x.liquidityDropPct) return all("liquidity_drop", true, `liquidit\xE9 retir\xE9e du pool (-${drop.toFixed(0)}%)`);
    }
    if (now - s.lastTradeTs > x.staleMs) return all("stale", true, "plus aucune transaction");
    const price = s.price;
    if (price > pos.highestPrice) pos.highestPrice = price;
    const gainPct = (price / pos.entryPrice - 1) * 100;
    if (gainPct <= -x.stopLossPct) return all("stop_loss", false, `${gainPct.toFixed(1)}%`);
    let frac = 0;
    let reason = null;
    if (!pos.tp1Done && gainPct >= x.tp1Pct) {
      frac += x.tp1SellFraction;
      reason = "tp1";
    }
    if (!pos.tp2Done && gainPct >= x.tp2Pct) {
      frac += x.tp2SellFraction;
      reason = "tp2";
    }
    if (reason) {
      const tokens = Math.min(pos.tokens, pos.initialTokens * frac);
      return { reason, tokens, emergency: false, detail: `+${gainPct.toFixed(0)}%` };
    }
    if (pos.tp1Done) {
      const fromHigh = (1 - price / pos.highestPrice) * 100;
      if (fromHigh >= x.trailingPct) return all("trailing", false, `-${fromHigh.toFixed(0)}% depuis le plus haut`);
    }
    if (!pos.tp1Done && now - pos.openedAt >= x.timeStopMs && gainPct < x.timeStopMinGainPct) {
      return all("time_stop", false, `${((now - pos.openedAt) / 6e4).toFixed(0)} min \xE0 ${gainPct.toFixed(1)}%`);
    }
    return null;
  }
  function applySell(pos, action, tokensSold, solReceived, now) {
    pos.tokens = Math.max(0, pos.tokens - tokensSold);
    if (pos.tokens < pos.initialTokens * 1e-6) pos.tokens = 0;
    pos.realizedSol += solReceived;
    if (action.reason === "tp1") pos.tp1Done = true;
    if (action.reason === "tp2") {
      pos.tp1Done = true;
      pos.tp2Done = true;
    }
    pos.sells.push({ ts: now, reason: action.reason, tokens: tokensSold, sol: solReceived, price: tokensSold > 0 ? solReceived / tokensSold : 0 });
  }
  function fmt(n) {
    return n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${(n / 1e3).toFixed(0)}k` : n.toFixed(0);
  }
  function short(a) {
    return `${a.slice(0, 4)}\u2026${a.slice(-4)}`;
  }

  // src/engine.ts
  var Engine = class {
    constructor(cfg2, exec2, checker, risk, store2, devs2, notifier, opts = {}) {
      this.cfg = cfg2;
      this.exec = exec2;
      this.checker = checker;
      this.risk = risk;
      this.store = store2;
      this.devs = devs2;
      this.notifier = notifier;
      this.opts = opts;
      this.now = opts.now ?? Date.now;
    }
    cfg;
    exec;
    checker;
    risk;
    store;
    devs;
    notifier;
    opts;
    tokens = /* @__PURE__ */ new Map();
    positions = /* @__PURE__ */ new Map();
    safety = /* @__PURE__ */ new Map();
    safetyRunning = /* @__PURE__ */ new Set();
    entering = /* @__PURE__ */ new Set();
    rejected = /* @__PURE__ */ new Set();
    sellFailures = /* @__PURE__ */ new Map();
    rejectStats = /* @__PURE__ */ new Map();
    counters = { seen: 0, safetyChecks: 0, safetyPassed: 0, entries: 0, failedBuys: 0 };
    now;
    // ------------------------------------------------------------------ persistance
    restore(saved) {
      if (!saved) return;
      for (const p of saved.positions.filter((p2) => p2.mode === this.exec.kind)) {
        p.closing = false;
        this.positions.set(p.mint, p);
        const s = new TokenState(
          {
            kind: "create",
            ts: p.openedAt,
            signature: "",
            mint: p.mint,
            creator: p.creator,
            name: p.symbol,
            symbol: p.symbol,
            initialBuyTokens: 0,
            solAmount: 0,
            bondingCurveKey: "",
            vTokens: 0,
            vSol: 0,
            marketCapSol: 0,
            pool: p.liqPool
          },
          this.cfg.safety.minLiquiditySol
        );
        s.priceKnown = false;
        s.lastTradeTs = this.now();
        s.traded = true;
        this.tokens.set(p.mint, s);
        this.opts.subscribe?.([p.mint]);
      }
      if (this.positions.size) log.info(`${this.positions.size} position(s) restaur\xE9e(s)`);
    }
    save() {
      if (!this.opts.persist) return;
      const data = { positions: [...this.positions.values()], risk: this.risk.state };
      this.store.writeJson(`state-${this.exec.kind}.json`, data);
    }
    // ------------------------------------------------------------------ flux
    async handle(ev) {
      if (this.opts.record) this.store.append(`feed-${new Date(ev.ts).toISOString().slice(0, 10)}.jsonl`, ev);
      if (ev.kind === "create") {
        this.counters.seen++;
        this.devs.onLaunch(ev.creator, ev.mint, ev.ts, ev.vSol && ev.vTokens ? ev.vSol / ev.vTokens : 0);
        if (this.tokens.size >= this.cfg.watch.maxWatched) return;
        this.tokens.set(ev.mint, new TokenState(ev, this.cfg.safety.minLiquiditySol));
        this.opts.subscribe?.([ev.mint]);
        return;
      }
      const s = this.tokens.get(ev.mint);
      if (!s) return;
      if (ev.kind === "migration") {
        s.pool = ev.pool;
        s.migrated = true;
        return;
      }
      s.onTrade(ev);
      this.devs.onPrice(s.creator, s.mint, s.price, s.balances.get(s.creator) ?? 0);
      const pos = this.positions.get(ev.mint);
      if (pos) await this.checkExit(pos, s);
      else await this.maybeEnter(s);
    }
    /** Appelé régulièrement (toutes les ~2 s) : time stops, tokens inactifs, nettoyage */
    async tick() {
      const now = this.now();
      for (const pos of [...this.positions.values()]) {
        const s = this.tokens.get(pos.mint);
        if (s) await this.checkExit(pos, s);
      }
      const drop = [];
      for (const [mint, s] of this.tokens) {
        if (this.positions.has(mint)) continue;
        const age = s.ageMs(now);
        const tooOld = age > this.cfg.entry.maxTokenAgeMs;
        const inactive = age > this.cfg.watch.minActivityAfterMs && s.tradeCount() < this.cfg.watch.minTradesEarly;
        if (tooOld || inactive || this.rejected.has(mint)) drop.push(mint);
      }
      for (const m of drop) {
        this.tokens.delete(m);
        this.safety.delete(m);
        this.rejected.delete(m);
      }
      if (drop.length) this.opts.unsubscribe?.(drop);
    }
    /**
     * Après une mise en veille (iOS suspend les pages en arrière-plan), les transactions manquées
     * faussent les indicateurs : on oublie les tokens surveillés et on attend un prix frais
     * pour les positions ouvertes avant toute décision de sortie.
     */
    onResume(gapMs) {
      const now = this.now();
      const drop = [];
      for (const [mint, s] of this.tokens) {
        if (this.positions.has(mint)) {
          s.priceKnown = false;
          s.lastTradeTs = now;
        } else drop.push(mint);
      }
      for (const m of drop) {
        this.tokens.delete(m);
        this.safety.delete(m);
      }
      if (drop.length) this.opts.unsubscribe?.(drop);
      this.notifier.notify(
        `\u23F8 Bot en veille pendant ${Math.round(gapMs / 1e3)} s (\xE9cran \xE9teint ou app quitt\xE9e). ${this.positions.size ? `${this.positions.size} position(s) reprise(s) au prochain prix.` : "Surveillance relanc\xE9e."}`
      );
    }
    // ------------------------------------------------------------------ entrée
    async maybeEnter(s) {
      const now = this.now();
      if (this.entering.has(s.mint) || this.rejected.has(s.mint)) return;
      if (prefilter(s, now, this.cfg).length) return;
      const sr = this.safety.get(s.mint);
      if (!sr || now - sr.ts > this.cfg.safety.recheckMs) {
        const p = this.runSafety(s);
        if (this.opts.syncSafety) await p;
        else return;
      }
      const decision = evaluateEntry(s, this.safety.get(s.mint), now, this.cfg);
      if (!decision.ok) {
        const key = decision.reasons[0]?.replace(/[\d.,+%-]+/g, "#") ?? "?";
        this.rejectStats.set(key, (this.rejectStats.get(key) ?? 0) + 1);
        return;
      }
      const blockers = this.risk.blockers(now, this.positions.size, this.exposure());
      if (blockers.length) {
        log.info(`Signal ${s.symbol} ignor\xE9: ${blockers.join(", ")}`);
        return;
      }
      await this.open(s, decision.metrics);
    }
    async runSafety(s) {
      if (this.safetyRunning.has(s.mint)) return;
      this.safetyRunning.add(s.mint);
      try {
        this.counters.safetyChecks++;
        const r = await this.checker.check(s, this.now());
        this.safety.set(s.mint, r);
        if (this.opts.record) this.store.append(`feed-${new Date(r.ts).toISOString().slice(0, 10)}.jsonl`, { kind: "safety", ...r });
        if (r.ok) this.counters.safetyPassed++;
        const d = r.details;
        if (d.mintRevoked === false || d.freezeRevoked === false || (d.dangerousExtensions?.length ?? 0) > 0 || (d.taxPct ?? 0) > this.cfg.safety.maxTaxPct || (d.devRugs ?? 0) > 0) {
          this.rejected.add(s.mint);
        }
        log.debug(`anti-rug ${s.symbol}: ${r.ok ? "OK" : r.reasons.join(" | ")}`);
      } finally {
        this.safetyRunning.delete(s.mint);
      }
    }
    exposure() {
      let x = 0;
      for (const p of this.positions.values()) x += p.costSol - p.realizedSol > 0 ? p.costSol - p.realizedSol : 0;
      return x;
    }
    async open(s, metrics) {
      this.entering.add(s.mint);
      s.traded = true;
      try {
        const size = this.risk.positionSize();
        const res = await this.exec.buy(s, size, this.cfg.entry.slippagePct);
        if (!res) {
          this.counters.failedBuys++;
          log.info(`Achat rat\xE9 ${s.symbol} (${s.mint})`);
          return;
        }
        const now = this.now();
        this.counters.entries++;
        const pos = {
          id: `${s.mint.slice(0, 6)}-${now}`,
          mint: s.mint,
          symbol: s.symbol,
          mode: this.exec.kind,
          openedAt: now,
          entryPrice: res.solSpent / res.tokens,
          costSol: res.solSpent,
          initialTokens: res.tokens,
          tokens: res.tokens,
          realizedSol: 0,
          highestPrice: s.price,
          tp1Done: false,
          tp2Done: false,
          entryLiquiditySol: s.liquiditySol,
          liqPool: s.pool,
          entryDepth: s.depth,
          creator: s.creator,
          whales: this.safety.get(s.mint)?.details.whales ?? [],
          sells: []
        };
        this.positions.set(s.mint, pos);
        this.save();
        const m = metrics;
        this.notifier.notify(
          `\u{1F7E2} ACHAT ${this.exec.kind === "paper" ? "(paper) " : ""}${s.symbol}
${res.solSpent.toFixed(3)} SOL \xB7 \xE2ge ${m.ageMin.toFixed(0)} min \xB7 liq ${m.liquiditySol.toFixed(0)} SOL
holders ${m.holders} \xB7 acheteurs/vendeurs ${m.buyers}/${m.sellers} \xB7 pullback ${m.pullbackPct.toFixed(0)}%
https://pump.fun/coin/${s.mint}`,
          [{ text: "\u{1F534} Vendre tout", data: `sell:${s.mint}` }]
        );
      } finally {
        this.entering.delete(s.mint);
      }
    }
    // ------------------------------------------------------------------ sortie
    async checkExit(pos, s) {
      if (pos.closing || !s.priceKnown) return;
      const action = evaluateExit(pos, s, this.now(), this.cfg, this.exec.wallet);
      if (action) await this.executeSell(pos, s, action);
    }
    async manualSell(mint) {
      const pos = this.positions.get(mint) ?? [...this.positions.values()].find((p) => p.mint.startsWith(mint) || p.symbol.toLowerCase() === mint.toLowerCase());
      if (!pos) return "Position introuvable";
      const s = this.tokens.get(pos.mint);
      if (!s) return "Pas de donn\xE9es de march\xE9 pour ce token";
      if (pos.closing) return "Vente d\xE9j\xE0 en cours";
      await this.executeSell(pos, s, { reason: "manual", tokens: pos.tokens, emergency: true, detail: "demande manuelle" });
      return this.positions.has(pos.mint) ? `Vente de ${pos.symbol} \xE9chou\xE9e, nouvel essai automatique` : `${pos.symbol} vendu`;
    }
    async sellAll() {
      const out2 = [];
      for (const p of [...this.positions.values()]) out2.push(await this.manualSell(p.mint));
      return out2.join("\n") || "Aucune position";
    }
    async executeSell(pos, s, action) {
      pos.closing = true;
      try {
        const sellAll = action.tokens >= pos.tokens;
        const slip = action.emergency ? this.cfg.exit.emergencySlippagePct : this.cfg.exit.slippagePct;
        const res = await this.exec.sell(s, action.tokens, slip, sellAll);
        if (!res) {
          const n = (this.sellFailures.get(pos.mint) ?? 0) + 1;
          this.sellFailures.set(pos.mint, n);
          if (n === 3) this.notifier.notify(`\u26A0\uFE0F 3 ventes rat\xE9es sur ${pos.symbol} (${action.reason}). Nouvel essai en continu.`, [{ text: "\u{1F534} R\xE9essayer", data: `sell:${pos.mint}` }]);
          return;
        }
        this.sellFailures.delete(pos.mint);
        applySell(pos, action, res.tokensSold, res.solReceived, this.now());
        if (pos.tokens <= 0) this.close(pos, s);
        else {
          this.save();
          this.notifier.notify(`\u{1F7E1} ${action.reason.toUpperCase()} ${pos.symbol} : ${res.tokensSold.toFixed(0)} tokens vendus pour ${res.solReceived.toFixed(3)} SOL (${action.detail})`);
        }
      } finally {
        pos.closing = false;
      }
    }
    close(pos, s) {
      const now = this.now();
      const pnl = pos.realizedSol - pos.costSol;
      const t = {
        id: pos.id,
        mint: pos.mint,
        symbol: pos.symbol,
        mode: pos.mode,
        openedAt: pos.openedAt,
        closedAt: now,
        costSol: pos.costSol,
        proceedsSol: pos.realizedSol,
        pnlSol: pnl,
        pnlPct: pnl / pos.costSol * 100,
        maxGainPct: (pos.highestPrice / pos.entryPrice - 1) * 100,
        exitReasons: pos.sells.map((x) => x.reason)
      };
      this.positions.delete(pos.mint);
      this.risk.onClosed(t, now);
      this.store.append(`trades-${pos.mode}.jsonl`, t);
      this.save();
      const emoji = pnl >= 0 ? "\u2705" : "\u274C";
      this.notifier.notify(
        `${emoji} FERM\xC9 ${pos.symbol} : ${pnl >= 0 ? "+" : ""}${pnl.toFixed(4)} SOL (${t.pnlPct.toFixed(1)}%)
sorties : ${t.exitReasons.join(" \u2192 ")} \xB7 dur\xE9e ${((now - pos.openedAt) / 6e4).toFixed(1)} min
capital : ${this.risk.state.equitySol.toFixed(3)} SOL`
      );
      if (s.ageMs(now) > this.cfg.entry.maxTokenAgeMs) {
        this.tokens.delete(pos.mint);
        this.opts.unsubscribe?.([pos.mint]);
      }
    }
    // ------------------------------------------------------------------ affichage
    statusText() {
      const r = this.risk.state;
      const blockers = this.risk.blockers(this.now(), this.positions.size, this.exposure());
      return [
        `Mode : ${this.exec.kind.toUpperCase()}`,
        `Capital : ${r.equitySol.toFixed(3)} SOL \xB7 jour ${r.dayPnlSol >= 0 ? "+" : ""}${r.dayPnlSol.toFixed(4)} SOL`,
        `Positions : ${this.positions.size}/${this.cfg.risk.maxOpenPositions} \xB7 tokens surveill\xE9s : ${this.tokens.size}`,
        `Vus : ${this.counters.seen} \xB7 contr\xF4les : ${this.counters.safetyChecks} (OK ${this.counters.safetyPassed}) \xB7 entr\xE9es : ${this.counters.entries} \xB7 achats rat\xE9s : ${this.counters.failedBuys}`,
        blockers.length ? `\u26D4 ${blockers.join(", ")}` : "\u2705 Pr\xEAt \xE0 trader"
      ].join("\n");
    }
    positionsText() {
      if (!this.positions.size) return "Aucune position ouverte";
      const now = this.now();
      return [...this.positions.values()].map((p) => {
        const s = this.tokens.get(p.mint);
        const price = s?.priceKnown ? s.price : p.entryPrice;
        const g = (price / p.entryPrice - 1) * 100;
        return `${p.symbol} ${g >= 0 ? "+" : ""}${g.toFixed(1)}% \xB7 ${((now - p.openedAt) / 6e4).toFixed(0)} min \xB7 ${p.tp1Done ? "TP1\u2713 " : ""}${p.tp2Done ? "TP2\u2713 " : ""}
  ${p.mint}`;
      }).join("\n");
    }
    topRejects(n = 8) {
      return [...this.rejectStats.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => `${v} \xD7 ${k}`).join("\n");
    }
  };

  // src/util/curve.ts
  function spotPrice(vSol, vTokens) {
    return vSol / vTokens;
  }
  function quoteBuy(vSol, vTokens, solIn, feePct = 0) {
    const net = solIn * (1 - feePct / 100);
    const k = vSol * vTokens;
    const newVSol = vSol + net;
    const newVTokens = k / newVSol;
    return vTokens - newVTokens;
  }
  function quoteSell(vSol, vTokens, tokensIn, feePct = 0) {
    const k = vSol * vTokens;
    const newVTokens = vTokens + tokensIn;
    const newVSol = k / newVTokens;
    return (vSol - newVSol) * (1 - feePct / 100);
  }

  // src/exec/paper.ts
  var PaperExecutor = class {
    constructor(cfg2, rand = Math.random) {
      this.cfg = cfg2;
      this.rand = rand;
    }
    cfg;
    rand;
    kind = "paper";
    networkFee() {
      return this.cfg.entry.priorityFeeSol + this.cfg.entry.jitoTipSol + 5e-6;
    }
    async buy(s, sol2, slippagePct) {
      const p = this.cfg.paper;
      if (this.rand() < p.failRate) return null;
      const spot = spotPrice(s.vSol, s.vTokens);
      const net = sol2 * (1 - p.apiFeePct / 100);
      const tokens = quoteBuy(s.vSol, s.vTokens, net, p.curveFeePct) * (1 - p.extraSlippagePct / 100);
      const avg = sol2 / tokens;
      if ((avg / spot - 1) * 100 > slippagePct) return null;
      return { tokens, solSpent: sol2 + this.networkFee() };
    }
    async sell(s, tokens, slippagePct, _sellAll = false) {
      const p = this.cfg.paper;
      if (this.rand() < p.failRate) return null;
      const spot = spotPrice(s.vSol, s.vTokens);
      const gross = quoteSell(s.vSol, s.vTokens, tokens, p.curveFeePct) * (1 - p.apiFeePct / 100) * (1 - p.extraSlippagePct / 100);
      const avg = gross / tokens;
      if ((1 - avg / spot) * 100 > slippagePct) return null;
      return { tokensSold: tokens, solReceived: Math.max(0, gross - this.networkFee()) };
    }
    async balanceSol() {
      return null;
    }
  };

  // src/risk/riskManager.ts
  var dayOf = (ts) => new Date(ts).toISOString().slice(0, 10);
  var RiskManager = class {
    constructor(cfg2, saved) {
      this.cfg = cfg2;
      this.state = saved ?? {
        equitySol: cfg2.risk.capitalSol,
        day: dayOf(Date.now()),
        dayStartEquity: cfg2.risk.capitalSol,
        dayPnlSol: 0,
        consecutiveLosses: 0,
        pausedUntil: 0,
        manualPause: false
      };
    }
    cfg;
    state;
    rollDay(now) {
      const d = dayOf(now);
      if (d !== this.state.day) {
        this.state.day = d;
        this.state.dayStartEquity = this.state.equitySol;
        this.state.dayPnlSol = 0;
      }
    }
    /** Raisons qui empêchent d'ouvrir une position (vide = autorisé) */
    blockers(now, openPositions, openExposureSol) {
      this.rollDay(now);
      const r = [];
      const s = this.state;
      if (s.manualPause) r.push("pause manuelle");
      if (s.haltedDay === s.day) r.push(`stop journalier atteint (-${this.cfg.risk.dailyStopPct}%)`);
      if (now < s.pausedUntil) r.push(`pause apr\xE8s ${this.cfg.risk.maxConsecutiveLosses} pertes cons\xE9cutives (jusqu'\xE0 ${new Date(s.pausedUntil).toISOString().slice(11, 16)} UTC)`);
      if (openPositions >= this.cfg.risk.maxOpenPositions) r.push(`${openPositions} positions ouvertes (max ${this.cfg.risk.maxOpenPositions})`);
      const size = this.positionSize();
      if (openExposureSol + size > s.equitySol - this.cfg.risk.feeReserveSol) r.push("capital insuffisant");
      return r;
    }
    /** Taille d'une nouvelle position en SOL */
    positionSize() {
      return this.state.equitySol * this.cfg.risk.riskPerTradePct / 100;
    }
    /** À appeler quand une position est entièrement fermée */
    onClosed(t, now) {
      this.rollDay(now);
      const s = this.state;
      s.equitySol += t.pnlSol;
      s.dayPnlSol += t.pnlSol;
      if (t.pnlSol < 0) s.consecutiveLosses++;
      else s.consecutiveLosses = 0;
      if (s.consecutiveLosses >= this.cfg.risk.maxConsecutiveLosses) {
        s.pausedUntil = now + this.cfg.risk.pauseAfterLossesMs;
        s.consecutiveLosses = 0;
      }
      if (s.dayPnlSol <= -(s.dayStartEquity * this.cfg.risk.dailyStopPct) / 100) s.haltedDay = s.day;
    }
    /** En live : recaler le capital sur le solde réel du wallet s'il est plus petit */
    syncEquity(walletSol) {
      if (walletSol < this.state.equitySol) this.state.equitySol = walletSol;
    }
  };

  // src/safety/rpc.ts
  var Rpc = class {
    constructor(url, maxConcurrent = 4) {
      this.url = url;
      this.maxConcurrent = maxConcurrent;
    }
    url;
    maxConcurrent;
    id = 0;
    active = 0;
    queue = [];
    async call(method, params) {
      if (this.active >= this.maxConcurrent) await new Promise((r) => this.queue.push(r));
      this.active++;
      try {
        for (let attempt = 0; ; attempt++) {
          const res = await fetch(this.url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ jsonrpc: "2.0", id: ++this.id, method, params })
          });
          if (res.status === 429 && attempt < 3) {
            await new Promise((r) => setTimeout(r, 500 * 2 ** attempt));
            continue;
          }
          if (!res.ok) throw new Error(`RPC ${method}: HTTP ${res.status}`);
          const j = await res.json();
          if (j.error) throw new Error(`RPC ${method}: ${j.error.message}`);
          return j.result;
        }
      } finally {
        this.active--;
        this.queue.shift()?.();
      }
    }
  };

  // src/safety/checks.ts
  var TOKEN_2022 = "TokenzQdBNbLqP5VEhdkAS6EPFLC1tMEpFAjaPqxgcRF";
  var SYSTEM_PROGRAM = "11111111111111111111111111111111";
  var OnChainSafetyChecker = class {
    constructor(cfg2, devs2) {
      this.cfg = cfg2;
      this.devs = devs2;
      this.rpc = new Rpc(cfg2.rpcUrl, 4);
    }
    cfg;
    devs;
    rpc;
    staticCache = /* @__PURE__ */ new Map();
    funderCache = /* @__PURE__ */ new Map();
    ownerKind = /* @__PURE__ */ new Map();
    async check(s, now) {
      const c = this.cfg.safety;
      const reasons = [];
      const d = {};
      try {
        const st = await this.staticInfo(s);
        d.mintRevoked = st.mintRevoked;
        d.freezeRevoked = st.freezeRevoked;
        d.tokenProgram = st.tokenProgram;
        d.taxPct = st.taxPct;
        d.dangerousExtensions = st.dangerous;
        if (c.requireMintRevoked && !st.mintRevoked) reasons.push("mint authority active");
        if (c.requireFreezeRevoked && !st.freezeRevoked) reasons.push("freeze authority active");
        if (st.taxPct > c.maxTaxPct) reasons.push(`taxe ${st.taxPct}%`);
        if (st.dangerous.length) reasons.push(`extensions dangereuses: ${st.dangerous.join(",")}`);
        d.liquiditySol = s.liquiditySol;
        d.liquidityLocked = s.pool === "pump" || s.pool === "pump-amm";
        if (s.liquiditySol < c.minLiquiditySol) reasons.push(`liquidit\xE9 ${s.liquiditySol.toFixed(1)} SOL`);
        if (!d.liquidityLocked) reasons.push(`liquidit\xE9 non v\xE9rifi\xE9e sur le pool ${s.pool}`);
        const holders = await this.largestHolders(s.mint);
        const supply = st.supply;
        const top10 = holders.slice(0, 10);
        d.top10Pct = top10.reduce((a, h) => a + h.amount, 0) / supply * 100;
        const devOnChain = holders.find((h) => h.owner === s.creator)?.amount;
        d.devPct = (devOnChain ?? s.balances.get(s.creator) ?? 0) / supply * 100;
        d.whales = holders.filter((h) => h.amount / supply * 100 >= this.cfg.exit.whalePct).map((h) => h.owner);
        if (d.top10Pct > c.maxTop10Pct) reasons.push(`top 10 = ${d.top10Pct.toFixed(1)}%`);
        if (d.devPct > c.maxDevPct) reasons.push(`dev = ${d.devPct.toFixed(1)}%`);
        const bundleWallets = await this.bundleWallets(s, st, top10.map((h) => h.owner));
        const amountOf = (w) => holders.find((h) => h.owner === w)?.amount ?? s.balances.get(w) ?? 0;
        d.bundlePct = [...bundleWallets].reduce((a, w) => a + amountOf(w), 0) / supply * 100;
        if (d.bundlePct > c.maxBundlePct) reasons.push(`bundles = ${d.bundlePct.toFixed(1)}%`);
        d.distinctSellers = s.sellers.size;
        if (s.sellers.size < c.minDistinctSellers) reasons.push(`seulement ${s.sellers.size} vendeurs distincts (test de vente)`);
        const ds = this.devs.stats(s.creator, now);
        d.devRugs = ds.rugs;
        d.devLaunches24h = ds.launches24h;
        if (ds.rugs > 0) reasons.push(`dev avec ${ds.rugs} rug(s)`);
        if (ds.launches24h > c.maxDevLaunches24h) reasons.push(`dev a lanc\xE9 ${ds.launches24h} tokens en 24h`);
      } catch (e) {
        reasons.push(`erreur RPC: ${e.message}`);
      }
      return { mint: s.mint, ts: now, ok: reasons.length === 0, reasons, details: d };
    }
    async staticInfo(s) {
      const cached = this.staticCache.get(s.mint);
      if (cached) return cached;
      const acc = await this.rpc.call("getAccountInfo", [s.mint, { encoding: "jsonParsed" }]);
      if (!acc.value) throw new Error("mint introuvable");
      const info = acc.value.data?.parsed?.info ?? {};
      const dangerous = [];
      let taxPct = 0;
      for (const ext of info.extensions ?? []) {
        switch (ext.extension) {
          case "transferFeeConfig": {
            const bps = Math.max(ext.state?.newerTransferFee?.transferFeeBasisPoints ?? 0, ext.state?.olderTransferFee?.transferFeeBasisPoints ?? 0);
            taxPct = bps / 100;
            break;
          }
          case "transferHook":
            if (ext.state?.programId) dangerous.push("transferHook");
            break;
          case "permanentDelegate":
            if (ext.state?.delegate) dangerous.push("permanentDelegate");
            break;
          case "nonTransferable":
            dangerous.push("nonTransferable");
            break;
          case "defaultAccountState":
            if (ext.state?.accountState === "frozen") dangerous.push("defaultFrozen");
            break;
          case "pausableConfig":
            if (ext.state?.authority) dangerous.push("pausable");
            break;
        }
      }
      const decimals = Number(info.decimals ?? 6);
      const st = {
        mintRevoked: info.mintAuthority == null,
        freezeRevoked: info.freezeAuthority == null,
        tokenProgram: acc.value.owner === TOKEN_2022 ? "token-2022" : "spl-token",
        taxPct,
        dangerous,
        supply: Number(info.supply ?? 0) / 10 ** decimals || 1e9
      };
      if (st.mintRevoked && st.freezeRevoked) this.staticCache.set(s.mint, st);
      return st;
    }
    /**
     * Plus gros détenteurs, hors comptes appartenant à un programme (courbe, pool PumpSwap...).
     * Un wallet normal appartient au System Program ; un pool appartient à son programme.
     */
    async largestHolders(mint) {
      const largest = await this.rpc.call("getTokenLargestAccounts", [mint]);
      const addrs = largest.value.map((a) => a.address);
      if (!addrs.length) return [];
      const infos = await this.rpc.call("getMultipleAccounts", [addrs, { encoding: "jsonParsed" }]);
      const owners = infos.value.map((acc) => acc?.data?.parsed?.info?.owner);
      await this.classifyOwners(owners.filter((o) => Boolean(o)));
      const byOwner = /* @__PURE__ */ new Map();
      owners.forEach((owner, i) => {
        if (!owner || this.ownerKind.get(owner) !== "wallet") return;
        byOwner.set(owner, (byOwner.get(owner) ?? 0) + (largest.value[i].uiAmount ?? 0));
      });
      return [...byOwner.entries()].map(([owner, amount]) => ({ owner, amount })).sort((a, b) => b.amount - a.amount);
    }
    async classifyOwners(owners) {
      if (this.ownerKind.size > 2e4) this.ownerKind.clear();
      const unknown = [...new Set(owners)].filter((o) => !this.ownerKind.has(o));
      if (!unknown.length) return;
      const r = await this.rpc.call("getMultipleAccounts", [unknown, { encoding: "base64", dataSlice: { offset: 0, length: 0 } }]);
      unknown.forEach((o, i) => {
        const acc = r.value[i];
        this.ownerKind.set(o, !acc || acc.owner === SYSTEM_PROGRAM ? "wallet" : "program");
      });
    }
    /** Wallets liés : achats dans le slot du lancement (+1) et wallets financés par la même source */
    async bundleWallets(s, st, topOwners) {
      const out2 = /* @__PURE__ */ new Set();
      if (s.bondingCurveKey) {
        try {
          const sigs = await this.oldestSignatures(s.bondingCurveKey);
          if (sigs.length) {
            st.createSlot ??= sigs[0].slot;
            for (const sg of sigs) {
              if (sg.slot > st.createSlot + 1) break;
              const w = s.earlySigs.get(sg.signature);
              if (w) out2.add(w);
            }
          }
        } catch (e) {
          log.debug(`bundle slot check ${s.mint}: ${e.message}`);
        }
      }
      if (this.cfg.safety.deepBundleCheck) {
        const candidates = [.../* @__PURE__ */ new Set([...topOwners, ...out2])].filter((w) => w !== s.creator).slice(0, 15);
        const funders = await Promise.all(candidates.map((w) => this.funderOf(w)));
        const groups = /* @__PURE__ */ new Map();
        candidates.forEach((w, i) => {
          const f = funders[i];
          if (!f) return;
          if (f === s.creator) out2.add(w);
          groups.set(f, [...groups.get(f) ?? [], w]);
        });
        for (const ws of groups.values()) if (ws.length >= 2) ws.forEach((w) => out2.add(w));
      }
      return out2;
    }
    /** Signatures les plus anciennes d'un compte (ordre chronologique) */
    async oldestSignatures(address) {
      let page = await this.rpc.call("getSignaturesForAddress", [address, { limit: 1e3 }]);
      for (let i = 0; i < 2 && page.length === 1e3; i++) {
        const before = page[page.length - 1].signature;
        const next = await this.rpc.call("getSignaturesForAddress", [address, { limit: 1e3, before }]);
        if (!next.length) break;
        page = next;
      }
      return page.filter((x) => !x.err).reverse();
    }
    /** Première source de SOL d'un wallet (heuristique sur ses 25 plus anciennes transactions visibles) */
    async funderOf(wallet) {
      if (this.funderCache.has(wallet)) return this.funderCache.get(wallet);
      if (this.funderCache.size > 2e4) this.funderCache.clear();
      let funder = null;
      try {
        const sigs = await this.rpc.call("getSignaturesForAddress", [wallet, { limit: 25 }]);
        const oldest = sigs[sigs.length - 1];
        if (oldest) {
          const tx = await this.rpc.call("getTransaction", [oldest.signature, { encoding: "jsonParsed", maxSupportedTransactionVersion: 0 }]);
          for (const ix of tx?.transaction?.message?.instructions ?? []) {
            const p = ix.parsed;
            if (p?.type === "transfer" && p.info?.destination === wallet && p.info?.lamports) {
              funder = p.info.source;
              break;
            }
          }
        }
      } catch (e) {
        log.debug(`funderOf ${wallet}: ${e.message}`);
      }
      this.funderCache.set(wallet, funder);
      return funder;
    }
  };

  // src/safety/devHistory.ts
  var DevHistory = class {
    /** @param retentionDays durée de conservation de l'historique (moins sur téléphone) */
    constructor(store2, retentionDays = 30) {
      this.store = store2;
      this.retentionDays = retentionDays;
      this.devs = store2.readJson("devs.json", {});
    }
    store;
    retentionDays;
    devs;
    dirty = false;
    onLaunch(dev, mint, ts, price) {
      const rec = this.devs[dev] ??= { launches: [] };
      rec.launches.push({ mint, ts, peakPrice: price, lastPrice: price, devSoldAll: false });
      if (rec.launches.length > 50) rec.launches.shift();
      this.dirty = true;
    }
    onPrice(dev, mint, price, devBalance) {
      const l = this.devs[dev]?.launches.find((x) => x.mint === mint);
      if (!l) return;
      l.lastPrice = price;
      if (price > l.peakPrice) l.peakPrice = price;
      if (devBalance <= 0) l.devSoldAll = true;
      const dd = 1 - price / l.peakPrice;
      if (!l.rug && (dd > 0.8 && l.devSoldAll || dd > 0.95)) {
        l.rug = true;
        this.dirty = true;
      }
    }
    stats(dev, now) {
      const ls = this.devs[dev]?.launches ?? [];
      return {
        rugs: ls.filter((l) => l.rug).length,
        launches24h: ls.filter((l) => now - l.ts < 864e5).length,
        launches: ls.length
      };
    }
    flush() {
      if (!this.dirty) return;
      const cutoff = Date.now() - this.retentionDays * 864e5;
      for (const [k, v] of Object.entries(this.devs)) {
        v.launches = v.launches.filter((l) => l.ts > cutoff);
        if (!v.launches.length) delete this.devs[k];
      }
      this.store.writeJson("devs.json", this.devs);
      this.dirty = false;
    }
  };

  // src/stats.ts
  function computeStats(trades) {
    const wins = trades.filter((t) => t.pnlSol > 0);
    const losses = trades.filter((t) => t.pnlSol <= 0);
    const sum = (a) => a.reduce((x, y) => x + y, 0);
    const avg = (a) => a.length ? sum(a) / a.length : 0;
    const grossWin = sum(wins.map((t) => t.pnlSol));
    const grossLoss = -sum(losses.map((t) => t.pnlSol));
    let peak = 0;
    let eq = 0;
    let mdd = 0;
    for (const t of [...trades].sort((a, b) => a.closedAt - b.closedAt)) {
      eq += t.pnlSol;
      peak = Math.max(peak, eq);
      mdd = Math.max(mdd, peak - eq);
    }
    const byExit = {};
    for (const t of trades) {
      const k = t.exitReasons[t.exitReasons.length - 1] ?? "?";
      byExit[k] ??= { n: 0, pnlSol: 0 };
      byExit[k].n++;
      byExit[k].pnlSol += t.pnlSol;
    }
    return {
      trades: trades.length,
      wins: wins.length,
      winRate: trades.length ? wins.length / trades.length * 100 : 0,
      pnlSol: sum(trades.map((t) => t.pnlSol)),
      avgWinPct: avg(wins.map((t) => t.pnlPct)),
      avgLossPct: avg(losses.map((t) => t.pnlPct)),
      expectancyPct: avg(trades.map((t) => t.pnlPct)),
      profitFactor: grossLoss > 0 ? grossWin / grossLoss : grossWin > 0 ? Infinity : 0,
      maxDrawdownSol: mdd,
      bestPct: trades.length ? Math.max(...trades.map((t) => t.pnlPct)) : 0,
      worstPct: trades.length ? Math.min(...trades.map((t) => t.pnlPct)) : 0,
      byExit
    };
  }
  function liveGateVerdict(s, minTrades) {
    if (s.trades < minTrades) return { ok: false, why: `${s.trades}/${minTrades} trades paper seulement` };
    if (s.expectancyPct <= 0) return { ok: false, why: `esp\xE9rance n\xE9gative en paper (${s.expectancyPct.toFixed(2)}% par trade)` };
    if (s.profitFactor < 1.2) return { ok: false, why: `profit factor trop faible en paper (${s.profitFactor.toFixed(2)} < 1.2)` };
    return { ok: true, why: `${s.trades} trades, esp\xE9rance +${s.expectancyPct.toFixed(2)}%, PF ${s.profitFactor.toFixed(2)}` };
  }

  // src/feed/parse.ts
  function parseMessage(m, ts) {
    if (!m || typeof m !== "object" || !m.mint) return null;
    if (m.txType === "create") {
      const ev = {
        kind: "create",
        ts,
        signature: String(m.signature ?? ""),
        mint: m.mint,
        creator: m.traderPublicKey,
        name: String(m.name ?? ""),
        symbol: String(m.symbol ?? ""),
        initialBuyTokens: Number(m.initialBuy ?? 0),
        solAmount: Number(m.solAmount ?? 0),
        bondingCurveKey: m.bondingCurveKey,
        vTokens: Number(m.vTokensInBondingCurve ?? 0),
        vSol: Number(m.vSolInBondingCurve ?? 0),
        marketCapSol: Number(m.marketCapSol ?? 0),
        pool: m.pool ?? "pump"
      };
      return ev;
    }
    if (m.txType === "buy" || m.txType === "sell") {
      const ev = {
        kind: "trade",
        ts,
        signature: String(m.signature ?? ""),
        mint: m.mint,
        trader: m.traderPublicKey,
        side: m.txType,
        tokenAmount: Number(m.tokenAmount ?? 0),
        solAmount: Number(m.solAmount ?? 0),
        newTokenBalance: Number(m.newTokenBalance ?? 0),
        vTokens: m.vTokensInBondingCurve != null ? Number(m.vTokensInBondingCurve) : void 0,
        vSol: m.vSolInBondingCurve != null ? Number(m.vSolInBondingCurve) : void 0,
        marketCapSol: m.marketCapSol != null ? Number(m.marketCapSol) : void 0,
        pool: m.pool ?? "pump"
      };
      return ev;
    }
    if (m.txType === "migrate" || m.txType === "migration" || m.pool === "pump-amm" && !m.txType) {
      return { kind: "migration", ts, mint: m.mint, pool: m.pool ?? "pump-amm" };
    }
    return null;
  }

  // web/src/feed.ts
  var BrowserFeed = class {
    constructor(url, apiKey = "") {
      this.url = url;
      this.apiKey = apiKey;
    }
    url;
    apiKey;
    ws;
    subscribed = /* @__PURE__ */ new Set();
    retry = 0;
    running = false;
    watchdog;
    lastMessageAt = 0;
    onEvent = () => {
    };
    onStatus = () => {
    };
    get connected() {
      return this.ws?.readyState === WebSocket.OPEN;
    }
    start() {
      if (this.running) return;
      this.running = true;
      this.connect();
      this.watchdog = window.setInterval(() => {
        if (this.running && this.lastMessageAt && Date.now() - this.lastMessageAt > 6e4) this.ws?.close();
      }, 15e3);
    }
    stop() {
      this.running = false;
      clearInterval(this.watchdog);
      this.ws?.close();
    }
    /** Reconnexion immédiate (au retour de veille) */
    kick() {
      if (this.running && !this.connected) {
        this.ws?.close();
        this.retry = 0;
        this.connect();
      }
    }
    connect() {
      const url = this.apiKey ? `${this.url}?api-key=${encodeURIComponent(this.apiKey)}` : this.url;
      let ws;
      try {
        ws = new WebSocket(url);
      } catch (e) {
        log.warn(`PumpPortal: ${e.message}`);
        return;
      }
      this.ws = ws;
      ws.onopen = () => {
        this.retry = 0;
        this.lastMessageAt = Date.now();
        this.send({ method: "subscribeNewToken" });
        this.send({ method: "subscribeMigration" });
        if (this.subscribed.size) this.send({ method: "subscribeTokenTrade", keys: [...this.subscribed] });
        this.onStatus(true);
      };
      ws.onmessage = (m) => {
        this.lastMessageAt = Date.now();
        let o;
        try {
          o = JSON.parse(String(m.data));
        } catch {
          return;
        }
        const ev = parseMessage(o, Date.now());
        if (ev) this.onEvent(ev);
      };
      ws.onclose = () => {
        if (this.ws !== ws) return;
        this.onStatus(false);
        if (!this.running) return;
        const delay = Math.min(3e4, 1e3 * 2 ** this.retry++);
        window.setTimeout(() => this.running && this.ws === ws && this.connect(), delay);
      };
    }
    send(o) {
      if (this.connected) this.ws.send(JSON.stringify(o));
    }
    subscribeTrades(mints) {
      const fresh = mints.filter((m) => !this.subscribed.has(m));
      fresh.forEach((m) => this.subscribed.add(m));
      if (fresh.length) this.send({ method: "subscribeTokenTrade", keys: fresh });
    }
    unsubscribeTrades(mints) {
      const old = mints.filter((m) => this.subscribed.delete(m));
      if (old.length) this.send({ method: "unsubscribeTokenTrade", keys: old });
    }
  };

  // web/src/live.ts
  var import_tweetnacl = __toESM(require_nacl_fast(), 1);

  // src/util/base58.ts
  var ALPHABET = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
  var MAP = new Map([...ALPHABET].map((c, i) => [c, i]));
  function b58encode(bytes) {
    let zeros = 0;
    while (zeros < bytes.length && bytes[zeros] === 0) zeros++;
    const digits = [];
    for (const byte of bytes) {
      let carry = byte;
      for (let j = 0; j < digits.length; j++) {
        carry += digits[j] << 8;
        digits[j] = carry % 58;
        carry = carry / 58 | 0;
      }
      while (carry) {
        digits.push(carry % 58);
        carry = carry / 58 | 0;
      }
    }
    return "1".repeat(zeros) + digits.reverse().map((d) => ALPHABET[d]).join("");
  }
  function b58decode(str) {
    const s = str.trim();
    let zeros = 0;
    while (zeros < s.length && s[zeros] === "1") zeros++;
    const bytes = [];
    for (const c of s) {
      const v = MAP.get(c);
      if (v === void 0) throw new Error("caract\xE8re base58 invalide");
      let carry = v;
      for (let j = 0; j < bytes.length; j++) {
        carry += bytes[j] * 58;
        bytes[j] = carry & 255;
        carry >>= 8;
      }
      while (carry) {
        bytes.push(carry & 255);
        carry >>= 8;
      }
    }
    return new Uint8Array([...new Array(zeros).fill(0), ...bytes.reverse()]);
  }

  // web/src/live.ts
  var BrowserLiveExecutor = class {
    constructor(cfg2) {
      this.cfg = cfg2;
      const kp = keypairFromBase58(cfg2.walletPrivateKey);
      this.secret = kp.secretKey;
      this.wallet = kp.publicKey;
      this.rpc = new Rpc(cfg2.rpcUrl, 4);
      this.send = new Rpc(cfg2.sendUrl, 4);
    }
    cfg;
    kind = "live";
    wallet;
    secret;
    rpc;
    send;
    async balanceSol() {
      const r = await this.rpc.call("getBalance", [this.wallet]);
      return r.value / 1e9;
    }
    async buy(s, sol2, slippagePct) {
      const sig = await this.trade({ action: "buy", mint: s.mint, amount: sol2, denominatedInSol: "true", slippage: slippagePct });
      if (!sig) return null;
      const d = await this.deltas(sig, s.mint);
      if (!d || d.tokenDelta <= 0) return null;
      return { tokens: d.tokenDelta, solSpent: -d.solDelta, signature: sig };
    }
    async sell(s, tokens, slippagePct, sellAll) {
      const amount = sellAll ? "100%" : Math.floor(tokens * 1e6) / 1e6;
      const sig = await this.trade({ action: "sell", mint: s.mint, amount, denominatedInSol: "false", slippage: slippagePct });
      if (!sig) return null;
      const d = await this.deltas(sig, s.mint);
      if (!d || d.tokenDelta >= 0) return null;
      return { tokensSold: -d.tokenDelta, solReceived: d.solDelta, signature: sig };
    }
    async trade(p) {
      try {
        const res = await fetch(this.cfg.pumpPortalTradeUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ publicKey: this.wallet, ...p, priorityFee: this.cfg.entry.priorityFeeSol, pool: "auto" })
        });
        if (!res.ok) {
          log.warn(`PumpPortal ${p.action}: HTTP ${res.status} ${await res.text().catch(() => "")}`);
          return null;
        }
        const tx = new Uint8Array(await res.arrayBuffer());
        const sig = signTransaction(tx, this.secret);
        await this.send.call("sendTransaction", [base64(tx), { encoding: "base64", skipPreflight: true, maxRetries: 3 }]);
        return await this.waitConfirmed(sig) ? sig : null;
      } catch (e) {
        log.warn(`${p.action} ${p.mint} \xE9chou\xE9: ${e.message}`);
        return null;
      }
    }
    async waitConfirmed(sig, timeoutMs = 4e4) {
      const end = Date.now() + timeoutMs;
      while (Date.now() < end) {
        const r = await this.rpc.call("getSignatureStatuses", [[sig]]);
        const st = r.value[0];
        if (st?.err) {
          log.warn(`transaction en erreur: ${JSON.stringify(st.err)}`);
          return false;
        }
        if (st && (st.confirmationStatus === "confirmed" || st.confirmationStatus === "finalized")) return true;
        await new Promise((r2) => setTimeout(r2, 800));
      }
      log.warn("transaction non confirm\xE9e apr\xE8s 40 s");
      return false;
    }
    async deltas(sig, mint) {
      for (let i = 0; i < 10; i++) {
        const tx = await this.rpc.call("getTransaction", [sig, { encoding: "json", maxSupportedTransactionVersion: 0, commitment: "confirmed" }]);
        if (tx?.meta) {
          const solDelta = (tx.meta.postBalances[0] - tx.meta.preBalances[0]) / 1e9;
          const find = (arr) => arr?.find((b) => b.mint === mint && b.owner === this.wallet)?.uiTokenAmount?.uiAmount ?? 0;
          return { solDelta, tokenDelta: find(tx.meta.postTokenBalances) - find(tx.meta.preTokenBalances) };
        }
        await new Promise((r) => setTimeout(r, 1e3));
      }
      return null;
    }
  };
  function keypairFromBase58(key) {
    const raw = key.trim().startsWith("[") ? Uint8Array.from(JSON.parse(key)) : b58decode(key);
    if (raw.length !== 64) throw new Error("cl\xE9 priv\xE9e invalide (64 octets attendus)");
    const kp = import_tweetnacl.default.sign.keyPair.fromSecretKey(raw);
    return { secretKey: kp.secretKey, publicKey: b58encode(kp.publicKey) };
  }
  function signTransaction(tx, secret) {
    let n = 0;
    let shift = 0;
    let off = 0;
    for (; ; ) {
      const b = tx[off++];
      n |= (b & 127) << shift;
      if (!(b & 128)) break;
      shift += 7;
    }
    if (n < 1) throw new Error("transaction sans emplacement de signature");
    const message = tx.subarray(off + 64 * n);
    const sig = import_tweetnacl.default.sign.detached(message, secret);
    tx.set(sig, off);
    return b58encode(sig);
  }
  function base64(bytes) {
    let s = "";
    for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode(...bytes.subarray(i, i + 32768));
    return btoa(s);
  }

  // web/src/settings.ts
  var KEY = "sniper-settings";
  function loadSettings() {
    try {
      return JSON.parse(localStorage.getItem(KEY) ?? "{}");
    } catch {
      return {};
    }
  }
  function saveSettings(s) {
    localStorage.setItem(KEY, JSON.stringify(s));
  }
  var MOBILE_DEFAULTS = { MAX_WATCHED: "150", RECORD_FEED: "false" };
  function configFrom(s) {
    return buildConfig((k) => s[k] !== void 0 && s[k] !== "" ? s[k] : MOBILE_DEFAULTS[k]);
  }
  var GROUPS = [
    {
      title: "Connexion",
      fields: [
        { key: "RPC_URL", label: "URL du RPC Solana", type: "text", get: (c) => c.rpcUrl, help: "Cr\xE9e une cl\xE9 gratuite sur helius.dev et colle l\u2019URL \xAB Mainnet RPC \xBB. Le RPC public bloque vite les contr\xF4les anti-rug." },
        { key: "PUMPPORTAL_API_KEY", label: "Cl\xE9 PumpPortal (optionnel)", type: "secret", get: (c) => c.pumpPortalApiKey }
      ]
    },
    {
      title: "Capital et risque",
      fields: [
        { key: "CAPITAL_SOL", label: "Capital d\xE9di\xE9 (SOL)", get: (c) => c.risk.capitalSol, help: "En paper : capital fictif. En live : plafonn\xE9 au solde r\xE9el du wallet." },
        { key: "RISK_PER_TRADE_PCT", label: "Mise par trade (% du capital)", get: (c) => c.risk.riskPerTradePct },
        { key: "MAX_OPEN_POSITIONS", label: "Positions ouvertes max", get: (c) => c.risk.maxOpenPositions },
        { key: "DAILY_STOP_PCT", label: "Arr\xEAt du jour \xE0 -X %", get: (c) => c.risk.dailyStopPct },
        { key: "MAX_CONSECUTIVE_LOSSES", label: "Pause apr\xE8s N pertes de suite", get: (c) => c.risk.maxConsecutiveLosses },
        { key: "PAUSE_AFTER_LOSSES_MIN", label: "Dur\xE9e de la pause (min)", get: (c) => c.risk.pauseAfterLossesMs / 6e4 }
      ]
    },
    {
      title: "Filtres anti-rug",
      fields: [
        { key: "MIN_LIQUIDITY_SOL", label: "Liquidit\xE9 min (SOL)", get: (c) => c.safety.minLiquiditySol },
        { key: "MAX_TOP10_PCT", label: "Top 10 holders max (%)", get: (c) => c.safety.maxTop10Pct },
        { key: "MAX_DEV_PCT", label: "Wallet du dev max (%)", get: (c) => c.safety.maxDevPct },
        { key: "MAX_TAX_PCT", label: "Taxe max (%)", get: (c) => c.safety.maxTaxPct },
        { key: "MAX_BUNDLE_PCT", label: "Bundles max (%)", get: (c) => c.safety.maxBundlePct },
        { key: "MIN_DISTINCT_SELLERS", label: "Test de vente : vendeurs distincts min", get: (c) => c.safety.minDistinctSellers },
        { key: "MAX_DEV_LAUNCHES_24H", label: "Lancements du dev max / 24 h", get: (c) => c.safety.maxDevLaunches24h },
        { key: "DEEP_BUNDLE_CHECK", label: "Recherche des wallets financ\xE9s par la m\xEAme source", type: "bool", get: (c) => c.safety.deepBundleCheck }
      ]
    },
    {
      title: "Momentum et entr\xE9e",
      fields: [
        { key: "MIN_HOLDERS", label: "Holders min", get: (c) => c.momentum.minHolders },
        { key: "MIN_BUYER_SELLER_RATIO", label: "Ratio acheteurs / vendeurs min", get: (c) => c.momentum.minBuyerSellerRatio },
        { key: "MAX_TOKEN_AGE_MIN", label: "\xC2ge max du token (min)", get: (c) => c.entry.maxTokenAgeMs / 6e4 },
        { key: "PULLBACK_MIN_PCT", label: "Pullback min (%)", get: (c) => c.entry.pullbackMinPct },
        { key: "PULLBACK_MAX_PCT", label: "Pullback max (%)", get: (c) => c.entry.pullbackMaxPct },
        { key: "RECOVERY_PCT", label: "Reprise min apr\xE8s le creux (%)", get: (c) => c.entry.recoveryPct },
        { key: "MAX_PUMP_PCT", label: "Pas d\u2019entr\xE9e apr\xE8s +X %", get: (c) => c.entry.maxPumpPct },
        {
          key: "PUMP_REFERENCE",
          label: "+X % mesur\xE9 depuis",
          type: "select",
          get: (c) => c.entry.pumpReference,
          options: [["eligibility", "le moment o\xF9 la liquidit\xE9 min est atteinte"], ["launch", "le lancement (bloque presque tout)"]]
        },
        { key: "SLIPPAGE_PCT", label: "Slippage max \xE0 l\u2019achat (%)", get: (c) => c.entry.slippagePct },
        { key: "PRIORITY_FEE_SOL", label: "Priority fee (SOL)", get: (c) => c.entry.priorityFeeSol }
      ]
    },
    {
      title: "Sortie",
      fields: [
        { key: "STOP_LOSS_PCT", label: "Stop loss (-%)", get: (c) => c.exit.stopLossPct },
        { key: "TP1_PCT", label: "TP1 : vendre 50 % \xE0 +%", get: (c) => c.exit.tp1Pct },
        { key: "TP2_PCT", label: "TP2 : vendre 25 % \xE0 +%", get: (c) => c.exit.tp2Pct },
        { key: "TRAILING_PCT", label: "Trailing stop sous le plus haut (%)", get: (c) => c.exit.trailingPct },
        { key: "TIME_STOP_MIN", label: "Time stop (min)", get: (c) => c.exit.timeStopMs / 6e4 },
        { key: "TIME_STOP_MIN_GAIN_PCT", label: "Time stop si gain < %", get: (c) => c.exit.timeStopMinGainPct },
        { key: "LIQUIDITY_DROP_PCT", label: "Urgence : liquidit\xE9 -%", get: (c) => c.exit.liquidityDropPct },
        {
          key: "LIQUIDITY_DROP_MODE",
          label: "Mesure de la liquidit\xE9",
          type: "select",
          get: (c) => c.exit.liquidityDropMode,
          options: [["depth", "retrait de liquidit\xE9 du pool (recommand\xE9)"], ["raw", "SOL dans le pool (\u2248 stop \xE0 -15 %)"]]
        },
        { key: "EXIT_SLIPPAGE_PCT", label: "Slippage max \xE0 la vente (%)", get: (c) => c.exit.slippagePct },
        { key: "EMERGENCY_SLIPPAGE_PCT", label: "Slippage max en urgence (%)", get: (c) => c.exit.emergencySlippagePct }
      ]
    },
    {
      title: "Simulation (paper)",
      fields: [
        { key: "PAPER_CURVE_FEE_PCT", label: "Frais pump.fun (%)", get: (c) => c.paper.curveFeePct },
        { key: "PAPER_API_FEE_PCT", label: "Frais PumpPortal (%)", get: (c) => c.paper.apiFeePct },
        { key: "PAPER_EXTRA_SLIPPAGE_PCT", label: "Glissement latence + MEV (%)", get: (c) => c.paper.extraSlippagePct },
        { key: "PAPER_FAIL_RATE", label: "Taux de transactions rat\xE9es (0-1)", get: (c) => c.paper.failRate }
      ]
    }
  ];

  // web/src/onboarding.ts
  function isStandalone() {
    return navigator.standalone === true || matchMedia("(display-mode: standalone)").matches;
  }
  var isIos = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  var SHARE_ICON = `<svg viewBox="0 0 24 24" width="22" height="22" aria-label="Partager" role="img"><path d="M12 3v12M7 8l5-5 5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
  var PUBLIC_RPC = "https://api.mainnet-beta.solana.com";
  function runOnboarding(settings2, save, onDone) {
    const draft = { ...settings2 };
    const root = document.createElement("div");
    root.className = "onb";
    document.body.appendChild(root);
    const steps = [
      {
        id: "welcome",
        html: () => `<h2>Bienvenue</h2>
        <p>Ce bot rep\xE8re les nouveaux memecoins Solana sur pump.fun, \xE9carte ceux qui ressemblent \xE0 des arnaques, et g\xE8re les sorties tout seul.</p>
        <p><b>Il d\xE9marre en simulation (paper)</b> : aucun SOL n\u2019est engag\xE9. Le vrai trading n\u2019est possible qu\u2019apr\xE8s 100 trades simul\xE9s rentables, frais compris.</p>
        <p class="warn">La plupart des memecoins finissent \xE0 z\xE9ro. Ne mets jamais en jeu de l\u2019argent que tu ne peux pas perdre.</p>
        <button class="big go" data-next>Commencer</button>`
      },
      {
        id: "install",
        skip: () => isStandalone(),
        html: () => `<h2>Installer l\u2019app</h2>
        ${isIos() ? `<ol class="steps">
                <li>Appuie sur <b>Partager</b> <span class="ico">${SHARE_ICON}</span> en bas de Safari (ou en haut sur iPad).</li>
                <li>Fais d\xE9filer et choisis <b>Sur l\u2019\xE9cran d\u2019accueil</b>, puis <b>Ajouter</b>.</li>
                <li>Ferme Safari et ouvre <b>Sniper</b> depuis ton \xE9cran d\u2019accueil.</li>
              </ol>
              <p class="warn">Important : sur iPhone, l\u2019app de l\u2019\xE9cran d\u2019accueil et Safari ne partagent pas leurs donn\xE9es. Fais les r\xE9glages <b>dans l\u2019app</b>, pas ici. En plus, iOS peut effacer les donn\xE9es d\u2019un site Safari inutilis\xE9 pendant 7 jours, pas celles d\u2019une app de l\u2019\xE9cran d\u2019accueil.</p>` : `<p>Ouvre cette page dans <b>Safari sur ton iPhone</b>, puis Partager \u203A <b>Sur l\u2019\xE9cran d\u2019accueil</b>. Sur Android : menu \u22EE \u203A <b>Ajouter \xE0 l\u2019\xE9cran d\u2019accueil</b>.</p>`}
        <button class="ghost" data-next>Continuer quand m\xEAme ici</button>`
      },
      {
        id: "rpc",
        html: () => `<h2>Connexion \xE0 Solana</h2>
        <p>Le bot a besoin d\u2019un acc\xE8s \xE0 la blockchain (un \xAB RPC \xBB) pour faire ses contr\xF4les anti-arnaque. Helius en donne un gratuit, en 2 minutes depuis ton t\xE9l\xE9phone :</p>
        <ol class="steps">
          <li>Ouvre <a href="https://www.helius.dev" target="_blank" rel="noopener">helius.dev</a> et cr\xE9e un compte gratuit (\xAB Start for free \xBB).</li>
          <li>Sur ton tableau de bord, copie l\u2019URL <b>Mainnet</b> (elle commence par <code>https://mainnet.helius-rpc.com/?api-key=</code>).</li>
          <li>Reviens ici et appuie sur <b>Coller</b>.</li>
        </ol>
        <label><span>URL du RPC</span><input id="onb-rpc" type="url" autocapitalize="off" autocomplete="off" placeholder="https://mainnet.helius-rpc.com/?api-key=\u2026" value="${draft.RPC_URL ?? ""}"></label>
        <div class="two"><button class="ghost" id="onb-paste">Coller</button><button class="ghost" id="onb-test">Tester</button></div>
        <p id="onb-out" class="muted"></p>
        <button class="big go" id="onb-rpc-ok">Continuer</button>
        <button class="link" id="onb-public">Essayer sans compte (RPC public, beaucoup plus lent)</button>`,
        bind: (r, next) => {
          const input = r.querySelector("#onb-rpc");
          const out2 = r.querySelector("#onb-out");
          const test = async () => {
            const url = input.value.trim();
            if (!/^https:\/\//.test(url)) {
              out2.textContent = "L\u2019URL doit commencer par https://";
              return false;
            }
            out2.textContent = "Test en cours\u2026";
            try {
              const slot = await new Rpc(url).call("getSlot", []);
              out2.textContent = `\u2705 Connect\xE9 \xE0 Solana (bloc ${slot.toLocaleString("fr-FR")})`;
              return true;
            } catch (e) {
              out2.textContent = `\u274C ${e.message}. V\xE9rifie l\u2019URL copi\xE9e.`;
              return false;
            }
          };
          r.querySelector("#onb-paste").addEventListener("click", async () => {
            try {
              input.value = (await navigator.clipboard.readText()).trim();
              void test();
            } catch {
              out2.textContent = "Appuie longuement dans le champ puis \xAB Coller \xBB.";
              input.focus();
            }
          });
          r.querySelector("#onb-test").addEventListener("click", () => void test());
          r.querySelector("#onb-rpc-ok").addEventListener("click", async () => {
            if (!await test()) return;
            draft.RPC_URL = input.value.trim();
            next();
          });
          r.querySelector("#onb-public").addEventListener("click", () => {
            draft.RPC_URL = PUBLIC_RPC;
            next();
          });
        }
      },
      {
        id: "capital",
        html: () => `<h2>Capital de simulation</h2>
        <p>Avec combien de SOL veux-tu simuler ? Chaque trade engage ${draft.RISK_PER_TRADE_PCT || "0,75"} % de ce capital.</p>
        <label><span>Capital fictif (SOL)</span><input id="onb-cap" type="text" inputmode="decimal" value="${draft.CAPITAL_SOL || "10"}"></label>
        <p class="muted">En dessous d\u2019environ 10 SOL, les frais fixes de chaque transaction mangent une grosse part des gains : simule avec le capital que tu comptes vraiment utiliser.</p>
        <button class="big go" id="onb-cap-ok">Continuer</button>`,
        bind: (r, next) => {
          r.querySelector("#onb-cap-ok").addEventListener("click", () => {
            const v = Number(r.querySelector("#onb-cap").value.replace(",", "."));
            if (!(v > 0)) return;
            draft.CAPITAL_SOL = String(v);
            next();
          });
        }
      },
      {
        id: "ready",
        html: () => `<h2>C\u2019est pr\xEAt</h2>
        <ul class="steps">
          <li>Le bot ne travaille que <b>si l\u2019app est ouverte et l\u2019\xE9cran allum\xE9</b> : iOS le met en pause sinon.</li>
          <li>Branche ton iPhone et r\xE8gle <b>R\xE9glages \u203A Luminosit\xE9 et affichage \u203A Verrouillage automatique \u203A Jamais</b> pendant les sessions.</li>
          <li>Suis les r\xE9sultats dans l\u2019onglet <b>Stats</b>. Tous les seuils de la strat\xE9gie sont modifiables dans <b>R\xE9glages</b>.</li>
        </ul>
        <button class="big go" data-next>D\xE9marrer le bot</button>`
      }
    ];
    let i = 0;
    const show = () => {
      while (i < steps.length && steps[i].skip?.()) i++;
      if (i >= steps.length) {
        draft.ONBOARDED = "true";
        save(draft);
        root.remove();
        onDone();
        return;
      }
      const st = steps[i];
      const shown = steps.filter((s) => !s.skip?.());
      const pos = shown.indexOf(st);
      root.innerHTML = `<div class="onb-card"><div class="dots">${shown.map((_, k) => `<i class="${k <= pos ? "on" : ""}"></i>`).join("")}</div>${st.html()}</div>`;
      const next = () => {
        i++;
        show();
      };
      root.querySelectorAll("[data-next]").forEach((b) => b.addEventListener("click", next));
      st.bind?.(root, next);
      root.scrollTop = 0;
    };
    show();
  }
  async function shareCsv(filename, csv) {
    const file = new File([csv], filename, { type: "text/csv" });
    const nav = navigator;
    try {
      if (nav.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: filename });
        return "R\xE9sultats partag\xE9s.";
      }
    } catch (e) {
      if (e.name === "AbortError") return "";
    }
    try {
      await navigator.clipboard.writeText(csv);
      return "R\xE9sultats copi\xE9s : colle-les dans Notes ou un e-mail.";
    } catch {
      return "Partage impossible sur cet appareil.";
    }
  }

  // web/src/store.ts
  var DB = "sniper";
  var OS = "kv";
  function idb() {
    return new Promise((resolve, reject) => {
      const r = indexedDB.open(DB, 1);
      r.onupgradeneeded = () => r.result.createObjectStore(OS);
      r.onsuccess = () => resolve(r.result);
      r.onerror = () => reject(r.error);
    });
  }
  var IdbStore = class _IdbStore {
    constructor(db) {
      this.db = db;
    }
    db;
    mem = /* @__PURE__ */ new Map();
    dirty = /* @__PURE__ */ new Set();
    timer;
    static async open() {
      let db = null;
      try {
        db = await idb();
      } catch {
        return new _IdbStore(null);
      }
      const st = new _IdbStore(db);
      await new Promise((resolve) => {
        const tx = db.transaction(OS, "readonly");
        const req = tx.objectStore(OS).openCursor();
        req.onsuccess = () => {
          const c = req.result;
          if (!c) return resolve();
          st.mem.set(String(c.key), c.value);
          c.continue();
        };
        req.onerror = () => resolve();
      });
      return st;
    }
    get persistent() {
      return this.db !== null;
    }
    readJson(name, def) {
      return this.mem.has(name) ? structuredClone(this.mem.get(name)) : def;
    }
    writeJson(name, data) {
      this.mem.set(name, JSON.parse(JSON.stringify(data)));
      this.mark(name);
    }
    append(name, obj) {
      const arr = this.mem.get(name) ?? [];
      arr.push(JSON.parse(JSON.stringify(obj)));
      if (arr.length > 5e3) arr.splice(0, arr.length - 5e3);
      this.mem.set(name, arr);
      this.mark(name);
    }
    readLines(name) {
      return [...this.mem.get(name) ?? []];
    }
    remove(name) {
      this.mem.delete(name);
      this.mark(name);
    }
    mark(name) {
      this.dirty.add(name);
      if (this.timer === void 0) this.timer = window.setTimeout(() => this.flush(), 1500);
    }
    flush() {
      this.timer = void 0;
      if (!this.db || !this.dirty.size) return;
      const tx = this.db.transaction(OS, "readwrite");
      const os = tx.objectStore(OS);
      for (const k of this.dirty) {
        if (this.mem.has(k)) os.put(this.mem.get(k), k);
        else os.delete(k);
      }
      this.dirty.clear();
    }
  };

  // web/src/main.ts
  var $ = (id) => document.getElementById(id);
  var esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  var sol = (n, d = 3) => `${n >= 0 ? "+" : "\u2212"}${Math.abs(n).toFixed(d)}`;
  var pct = (n, d = 1) => `${n >= 0 ? "+" : "\u2212"}${Math.abs(n).toFixed(d)} %`;
  var hhmm = (ts) => new Date(ts).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
  var store;
  var settings;
  var cfg;
  var exec;
  var engine;
  var feed;
  var devs;
  var running = false;
  var connected = false;
  var lastTick = Date.now();
  var tickTimer;
  var wakeLock = null;
  var audio = null;
  var activity = [];
  var tab = "positions";
  var startupError = "";
  function kindOf(text) {
    if (text.startsWith("\u{1F7E2}")) return "buy";
    if (text.startsWith("\u{1F7E1}")) return "sell";
    if (text.startsWith("\u2705")) return "win";
    if (text.startsWith("\u274C")) return "loss";
    if (text.startsWith("\u26A0\uFE0F") || text.startsWith("\u23F8")) return "warn";
    return "info";
  }
  function pushActivity(text, kind = kindOf(text), mint) {
    activity.unshift({ ts: Date.now(), text, kind, mint });
    if (activity.length > 300) activity.length = 300;
    store.writeJson("activity", activity.slice(0, 300));
    if (kind === "buy" || kind === "win" || kind === "loss" || kind === "sell") beep(kind === "loss" ? 330 : 660);
    if (tab === "activity") renderActivity();
  }
  function beep(freq) {
    if (!audio || settings.SOUND === "false") return;
    const o = audio.createOscillator();
    const g = audio.createGain();
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.15, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(1e-3, audio.currentTime + 0.25);
    o.connect(g).connect(audio.destination);
    o.start();
    o.stop(audio.currentTime + 0.26);
  }
  async function boot() {
    store = await IdbStore.open();
    settings = loadSettings();
    cfg = configFrom(settings);
    activity = store.readJson("activity", []);
    addLogSink((level, msg) => {
      if (level === "warn" || level === "error") pushActivity(`\u26A0\uFE0F ${msg}`, "warn");
    });
    exec = new PaperExecutor(cfg);
    if (cfg.mode === "live") {
      const v = liveGateVerdict(paperStats(), cfg.liveGate.minPaperTrades);
      if (cfg.liveGate.enabled && !v.ok) startupError = `Mode live refus\xE9 : ${v.why}. Le bot reste en paper.`;
      else {
        try {
          exec = new BrowserLiveExecutor(cfg);
        } catch (e) {
          startupError = `Mode live impossible : ${e.message}. Le bot reste en paper.`;
        }
      }
    }
    if (exec.kind === "paper") cfg = { ...cfg, mode: "paper" };
    devs = new DevHistory(store, 3);
    const saved = store.readJson(`state-${exec.kind}.json`, void 0);
    const risk = new RiskManager(cfg, saved?.risk);
    feed = new BrowserFeed(cfg.pumpPortalWs, cfg.pumpPortalApiKey);
    engine = new Engine(cfg, exec, new OnChainSafetyChecker(cfg, devs), risk, store, devs, {
      notify: (text, buttons) => pushActivity(text, kindOf(text), buttons?.[0]?.data.replace("sell:", ""))
    }, {
      subscribe: (m) => feed.subscribeTrades(m),
      unsubscribe: (m) => feed.unsubscribeTrades(m),
      persist: true
    });
    engine.restore(saved);
    feed.onEvent = (ev) => {
      engine.handle(ev).catch((e) => log.error(`handle: ${e.message}`));
    };
    feed.onStatus = (c) => {
      connected = c;
      renderHeader();
    };
    if (!store.persistent) startupError ||= "Navigation priv\xE9e : rien ne sera conserv\xE9. Ouvre la page dans un onglet normal.";
    bindUi();
    renderAll();
    window.setInterval(() => {
      renderHeader();
      if (tab === "positions") renderPositions();
    }, 1e3);
    void navigator.storage?.persist?.().catch(() => {
    });
    if (settings.ONBOARDED !== "true") {
      runOnboarding(settings, (s) => saveSettings(s), () => {
        sessionStorage.setItem("autostart", "1");
        location.reload();
      });
      return;
    }
    if (engine.positions.size || sessionStorage.getItem("autostart")) {
      sessionStorage.removeItem("autostart");
      start();
    }
  }
  function paperStats() {
    return computeStats(store.readLines("trades-paper.jsonl"));
  }
  async function start() {
    if (running) return;
    running = true;
    try {
      audio ??= new AudioContext();
      await audio.resume();
    } catch {
      audio = null;
    }
    feed.start();
    lastTick = Date.now();
    tickTimer = window.setInterval(tick, 2e3);
    await keepAwake();
    pushActivity(`\u25B6\uFE0F Bot d\xE9marr\xE9 en mode ${exec.kind.toUpperCase()}`, "info");
    renderAll();
  }
  function stop() {
    running = false;
    feed.stop();
    clearInterval(tickTimer);
    wakeLock?.release().catch(() => {
    });
    wakeLock = null;
    pushActivity(
      `\u23F9 Bot arr\xEAt\xE9${engine.positions.size ? ` \u2014 ${engine.positions.size} position(s) ouverte(s) ne sont plus surveill\xE9es` : ""}`,
      engine.positions.size ? "warn" : "info"
    );
    renderAll();
  }
  async function tick() {
    const now = Date.now();
    if (now - lastTick > 15e3) engine.onResume(now - lastTick);
    lastTick = now;
    try {
      await engine.tick();
    } catch (e) {
      log.error(`tick: ${e.message}`);
    }
    devs.flush();
  }
  async function keepAwake() {
    try {
      if ("wakeLock" in navigator) wakeLock = await navigator.wakeLock.request("screen");
    } catch {
      wakeLock = null;
    }
    renderHeader();
  }
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && running) {
      feed.kick();
      void keepAwake();
      const gap = Date.now() - lastTick;
      if (gap > 15e3) {
        lastTick = Date.now();
        engine.onResume(gap);
      }
    }
    if (document.visibilityState === "hidden") store.flush();
  });
  window.addEventListener("pagehide", () => store.flush());
  function renderAll() {
    renderHeader();
    renderTabs();
    renderPositions();
    renderActivity();
    renderStats();
    renderSettings();
  }
  function renderHeader() {
    const r = engine.risk.state;
    const blockers = engine.risk.blockers(Date.now(), engine.positions.size, 0);
    $("mode").textContent = exec.kind === "live" ? "LIVE" : "PAPER";
    $("mode").className = `badge ${exec.kind}`;
    const status = !running ? "Arr\xEAt\xE9" : connected ? "En marche" : "Connexion\u2026";
    $("status").textContent = status;
    $("status").className = `status ${!running ? "off" : connected ? "on" : "wait"}`;
    $("capital").textContent = `${r.equitySol.toFixed(3)} SOL`;
    $("day").textContent = `${sol(r.dayPnlSol, 4)} SOL aujourd\u2019hui`;
    $("day").className = r.dayPnlSol >= 0 ? "up" : "down";
    $("npos").textContent = `${engine.positions.size}/${cfg.risk.maxOpenPositions}`;
    $("nwatch").textContent = String(engine.tokens.size);
    $("nseen").textContent = String(engine.counters.seen);
    const btn = $("toggle");
    btn.textContent = running ? "Arr\xEAter le bot" : "D\xE9marrer le bot";
    btn.className = running ? "big stop" : "big go";
    const notes = [];
    if (startupError) notes.push(startupError);
    if (running && !wakeLock) notes.push("Garde cette page ouverte et l\u2019\xE9cran allum\xE9 : iOS met le bot en pause en arri\xE8re-plan. R\xE9glages iPhone \u203A Luminosit\xE9 \u203A Verrouillage auto : Jamais.");
    if (running && blockers.length) notes.push(`Entr\xE9es bloqu\xE9es : ${blockers.join(", ")}`);
    if (!settings.RPC_URL || settings.RPC_URL.includes("api.mainnet-beta.solana.com"))
      notes.push("RPC public : les contr\xF4les anti-arnaque seront lents. Ajoute une URL Helius gratuite dans R\xE9glages.");
    if (!isStandalone() && /iPhone|iPad/.test(navigator.userAgent))
      notes.push("Tu es dans Safari : installe l\u2019app (Partager \u203A Sur l\u2019\xE9cran d\u2019accueil) et utilise-la depuis l\u2019\xE9cran d\u2019accueil.");
    $("notes").innerHTML = notes.map((n) => `<p>${esc(n)}</p>`).join("");
  }
  function renderTabs() {
    $("hero").hidden = tab !== "positions";
    for (const t of ["positions", "activity", "stats", "settings"]) {
      $(`tab-${t}`).hidden = t !== tab;
      $(`nav-${t}`).setAttribute("aria-current", String(t === tab));
    }
  }
  function renderPositions() {
    const now = Date.now();
    const list = [...engine.positions.values()];
    $("positions").innerHTML = list.length ? list.map((p) => {
      const s = engine.tokens.get(p.mint);
      const price = s?.priceKnown ? s.price : p.entryPrice;
      const g = (price / p.entryPrice - 1) * 100;
      const value = p.realizedSol + p.tokens * price;
      const steps = [
        ["TP1", p.tp1Done],
        ["TP2", p.tp2Done]
      ].map(([l, d]) => `<span class="chip ${d ? "done" : ""}">${l}</span>`).join("");
      return `<article class="pos">
            <div class="row"><strong>${esc(p.symbol || p.mint.slice(0, 6))}</strong><span class="${g >= 0 ? "up" : "down"} big-num">${pct(g)}</span></div>
            <div class="row muted"><span>${((now - p.openedAt) / 6e4).toFixed(0)} min \xB7 mise ${p.costSol.toFixed(3)} SOL \xB7 valeur ${value.toFixed(3)}</span>${steps}</div>
            <div class="bar"><i style="width:${Math.max(0, Math.min(100, (g + cfg.exit.stopLossPct) / (cfg.exit.tp2Pct + cfg.exit.stopLossPct) * 100))}%"></i></div>
            <div class="row"><a href="https://pump.fun/coin/${esc(p.mint)}" target="_blank" rel="noopener">Voir sur pump.fun</a>
            <button class="sell" data-sell="${esc(p.mint)}">Vendre</button></div>
          </article>`;
    }).join("") + `<button class="ghost danger" id="sellall">Tout vendre</button>` : `<div class="empty"><p>Aucune position ouverte.</p><p class="muted">${running ? "Le bot surveille les nouveaux tokens et n\u2019ach\xE8te que ceux qui passent tous les filtres. Il peut se passer longtemps sans entr\xE9e : c\u2019est normal." : "Appuie sur \xAB D\xE9marrer le bot \xBB."}</p></div>`;
  }
  function renderActivity() {
    const rej = engine.topRejects(6);
    const c = engine.counters;
    $("funnel").innerHTML = [
      ["Tokens vus", c.seen],
      ["Contr\xF4les anti-rug", c.safetyChecks],
      ["Pass\xE9s", c.safetyPassed],
      ["Achats", c.entries]
    ].map(([l, v]) => `<div><b>${v}</b><span>${l}</span></div>`).join("");
    $("rejects").innerHTML = rej ? rej.split("\n").map((l) => `<li>${esc(l)}</li>`).join("") : '<li class="muted">Pas encore de donn\xE9es.</li>';
    $("log").innerHTML = activity.length ? activity.slice(0, 150).map((a) => `<li class="${a.kind}"><time>${hhmm(a.ts)}</time><span>${esc(a.text).replace(/\n/g, "<br>")}</span></li>`).join("") : '<li class="muted">Rien pour le moment.</li>';
  }
  function renderStats() {
    const mode = exec.kind;
    const trades = store.readLines(`trades-${mode}.jsonl`);
    const s = computeStats(trades);
    const gate = liveGateVerdict(paperStats(), cfg.liveGate.minPaperTrades);
    $("gate").innerHTML = `<b>${gate.ok ? "Passage en live possible" : "Pas encore pr\xEAt pour le live"}</b><span>${esc(gate.why)}</span>`;
    $("gate").className = `gate ${gate.ok ? "ok" : ""}`;
    $("kpis").innerHTML = [
      ["Trades", String(s.trades)],
      ["Gagnants", `${s.winRate.toFixed(0)} %`],
      ["P&L", `${sol(s.pnlSol, 3)} SOL`],
      ["Esp\xE9rance / trade", pct(s.expectancyPct, 2)],
      ["Profit factor", Number.isFinite(s.profitFactor) ? s.profitFactor.toFixed(2) : "\u221E"],
      ["Drawdown max", `${s.maxDrawdownSol.toFixed(3)} SOL`]
    ].map(([l, v]) => `<div><span>${l}</span><b>${v}</b></div>`).join("");
    const exits = Object.entries(s.byExit).sort((a, b) => b[1].n - a[1].n);
    const maxN = Math.max(1, ...exits.map(([, v]) => v.n));
    $("exits").innerHTML = exits.length ? exits.map(([k, v]) => `<div class="hrow"><span>${esc(k)}</span><i style="width:${v.n / maxN * 100}%"></i><b class="${v.pnlSol >= 0 ? "up" : "down"}">${v.n} \xB7 ${sol(v.pnlSol, 3)}</b></div>`).join("") : '<p class="muted">Aucun trade cl\xF4tur\xE9.</p>';
    $("trades").innerHTML = trades.slice(-30).reverse().map((t) => `<li><span>${esc(t.symbol)} <small>${hhmm(t.closedAt)} \xB7 ${esc(t.exitReasons.join(" \u2192 "))}</small></span><b class="${t.pnlSol >= 0 ? "up" : "down"}">${pct(t.pnlPct)}</b></li>`).join("");
    $("statsmode").textContent = mode === "live" ? "R\xE9sultats LIVE" : "R\xE9sultats PAPER";
  }
  function renderSettings() {
    const mode = settings.MODE === "live" ? "live" : "paper";
    const field = (f) => {
      const cur = settings[f.key] ?? String(f.get(cfg));
      const id = `s-${f.key}`;
      let input;
      if (f.type === "bool") input = `<input type="checkbox" id="${id}" ${cur === "true" ? "checked" : ""}>`;
      else if (f.type === "select")
        input = `<select id="${id}">${f.options.map(([v, l]) => `<option value="${v}" ${v === cur ? "selected" : ""}>${esc(l)}</option>`).join("")}</select>`;
      else
        input = `<input id="${id}" ${f.type === "secret" ? 'type="password" autocomplete="off"' : f.type === "text" ? 'type="url" autocapitalize="off"' : 'type="text" inputmode="decimal"'} value="${esc(cur)}">`;
      return `<label class="${f.type === "bool" ? "check" : ""}"><span>${esc(f.label)}</span>${input}${f.help ? `<small>${esc(f.help)}</small>` : ""}</label>`;
    };
    $("settings").innerHTML = `<fieldset><legend>Mode</legend>
      <label><span>Mode de trading</span><select id="s-MODE">
        <option value="paper" ${mode === "paper" ? "selected" : ""}>Paper : simulation, aucun SOL engag\xE9</option>
        <option value="live" ${mode === "live" ? "selected" : ""}>Live : vraies transactions</option></select>
        <small>Le live est refus\xE9 tant que le paper n\u2019a pas fait ${cfg.liveGate.minPaperTrades} trades avec une esp\xE9rance positive apr\xE8s frais.</small></label>
      <div id="livebox" ${mode === "live" ? "" : "hidden"}>
        <label><span>Cl\xE9 priv\xE9e du wallet D\xC9DI\xC9</span><input id="s-WALLET_PRIVATE_KEY" type="password" autocomplete="off" value="${esc(settings.WALLET_PRIVATE_KEY ?? "")}">
        <small>Cr\xE9e un nouveau wallet dans Phantom, mets-y seulement le capital de trading, exporte sa cl\xE9 priv\xE9e. Jamais ta cl\xE9 principale. Elle reste sur ce t\xE9l\xE9phone.</small></label>
        <p id="walletpub" class="muted"></p>
      </div>
      <label class="check"><span>Son \xE0 chaque achat / vente</span><input type="checkbox" id="s-SOUND" ${settings.SOUND === "false" ? "" : "checked"}></label>
    </fieldset>` + GROUPS.map((g) => `<fieldset><legend>${esc(g.title)}</legend>${g.fields.map(field).join("")}</fieldset>`).join("") + `<div class="actions"><button class="big go" id="save">Enregistrer</button>
      <button class="ghost" id="test">Tester la connexion</button>
      <div id="testout"></div>
      <button class="ghost" id="guide">Revoir le guide de d\xE9marrage</button>
      <button class="ghost danger" id="reset">Effacer les donn\xE9es paper</button></div>`;
    showWalletPub();
  }
  function showWalletPub() {
    const el = document.getElementById("walletpub");
    const key = document.getElementById("s-WALLET_PRIVATE_KEY")?.value;
    if (!el) return;
    if (!key) {
      el.textContent = "";
      return;
    }
    try {
      el.textContent = `Adresse du wallet : ${keypairFromBase58(key).publicKey}`;
    } catch (e) {
      el.textContent = `\u26A0\uFE0F ${e.message}`;
    }
  }
  function bindUi() {
    $("toggle").addEventListener("click", () => running ? stop() : start());
    for (const t of ["positions", "activity", "stats", "settings"])
      $(`nav-${t}`).addEventListener("click", () => {
        tab = t;
        renderTabs();
        if (t === "activity") renderActivity();
        if (t === "stats") renderStats();
        if (t === "positions") renderPositions();
        window.scrollTo(0, 0);
      });
    document.addEventListener("click", async (e) => {
      const el = e.target.closest("button");
      if (!el) return;
      if (el.dataset.sell) {
        el.disabled = true;
        el.textContent = "Vente\u2026";
        pushActivity(await engine.manualSell(el.dataset.sell), "info");
        renderPositions();
      } else if (el.id === "sellall") {
        if (el.dataset.armed !== "1") {
          el.dataset.armed = "1";
          el.textContent = "Confirmer : tout vendre";
          return;
        }
        el.disabled = true;
        pushActivity(await engine.sellAll(), "info");
        renderPositions();
      } else if (el.id === "save") saveFromForm();
      else if (el.id === "guide") {
        if (running) stop();
        saveSettings({ ...settings, ONBOARDED: "false" });
        location.reload();
      } else if (el.id === "share") {
        const trades = store.readLines(`trades-${exec.kind}.jsonl`);
        const head = "ouverture;fermeture;token;mint;mise_sol;recupere_sol;pnl_sol;pnl_pct;gain_max_pct;sorties";
        const rows = trades.map(
          (t) => [new Date(t.openedAt).toLocaleString("fr-FR"), new Date(t.closedAt).toLocaleString("fr-FR"), t.symbol, t.mint, t.costSol.toFixed(5), t.proceedsSol.toFixed(5), t.pnlSol.toFixed(5), t.pnlPct.toFixed(2), t.maxGainPct.toFixed(1), t.exitReasons.join(" > ")].map((v) => String(v).replace(/;/g, ",")).join(";")
        );
        const msg = await shareCsv(`sniper-${exec.kind}-${(/* @__PURE__ */ new Date()).toLocaleDateString("fr-FR").replace(/\//g, "-")}.csv`, [head, ...rows].join("\n"));
        if (msg) $("sharemsg").textContent = msg;
      } else if (el.id === "test") void testConnection();
      else if (el.id === "reset") {
        if (el.dataset.armed !== "1") {
          el.dataset.armed = "1";
          el.textContent = "Confirmer : tout effacer (paper)";
          return;
        }
        if (running) stop();
        store.remove("trades-paper.jsonl");
        store.remove("state-paper.json");
        store.remove("activity");
        store.flush();
        setTimeout(() => location.reload(), 300);
      }
    });
    document.addEventListener("change", (e) => {
      const t = e.target;
      if (t.id === "s-MODE") $("livebox").hidden = t.value !== "live";
    });
    document.addEventListener("input", (e) => {
      if (e.target.id === "s-WALLET_PRIVATE_KEY") showWalletPub();
    });
  }
  function saveFromForm() {
    const next = { ...settings };
    const read = (key) => document.getElementById(`s-${key}`);
    for (const key of ["MODE", "WALLET_PRIVATE_KEY", ...GROUPS.flatMap((g) => g.fields.map((f) => f.key))]) {
      const el = read(key);
      if (!el) continue;
      next[key] = el instanceof HTMLInputElement && el.type === "checkbox" ? String(el.checked) : el.value.trim().replace(",", ".");
    }
    next.SOUND = String(read("SOUND").checked);
    if (next.MODE === "live") {
      const gate = liveGateVerdict(paperStats(), cfg.liveGate.minPaperTrades);
      if (!gate.ok) {
        $("testout").innerHTML = `<p class="down">Live refus\xE9 : ${esc(gate.why)}. Repasse en Paper pour enregistrer.</p>`;
        $("testout").scrollIntoView({ block: "center" });
        return;
      } else {
        try {
          keypairFromBase58(next.WALLET_PRIVATE_KEY ?? "");
        } catch (e) {
          $("testout").innerHTML = `<p class="down">Cl\xE9 priv\xE9e : ${esc(e.message)}</p>`;
          return;
        }
      }
    }
    if (running && engine.positions.size && next.MODE !== settings.MODE) {
      $("testout").innerHTML = '<p class="down">Ferme d\u2019abord tes positions avant de changer de mode.</p>';
      return;
    }
    saveSettings(next);
    store.flush();
    setTimeout(() => location.reload(), 200);
  }
  async function testConnection() {
    const out2 = $("testout");
    const lines = [];
    const show = () => out2.innerHTML = lines.map((l) => `<p>${l}</p>`).join("");
    const rpcUrl = (document.getElementById("s-RPC_URL")?.value || cfg.rpcUrl).trim();
    lines.push("RPC\u2026 ");
    show();
    try {
      const slot = await new Rpc(rpcUrl).call("getSlot", []);
      lines[0] = `\u2705 RPC OK (slot ${slot})`;
    } catch (e) {
      lines[0] = `\u274C RPC : ${esc(e.message)}`;
    }
    lines.push("Flux PumpPortal\u2026");
    show();
    lines[1] = await new Promise((resolve) => {
      const ws = new WebSocket(cfg.pumpPortalWs);
      const t = setTimeout(() => {
        ws.close();
        resolve("\u274C Flux PumpPortal : pas de r\xE9ponse en 8 s");
      }, 8e3);
      ws.onopen = () => ws.send(JSON.stringify({ method: "subscribeNewToken" }));
      ws.onmessage = (m) => {
        if (String(m.data).includes("mint")) {
          clearTimeout(t);
          ws.close();
          resolve("\u2705 Flux PumpPortal OK (nouveaux tokens re\xE7us)");
        }
      };
      ws.onerror = () => {
        clearTimeout(t);
        resolve("\u274C Flux PumpPortal : connexion refus\xE9e");
      };
    });
    lines.push("API de trading (live)\u2026");
    show();
    try {
      const r = await fetch(cfg.pumpPortalTradeUrl, { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" });
      lines[2] = `\u2705 API de trading joignable depuis Safari (HTTP ${r.status}) : le mode live peut fonctionner`;
    } catch {
      lines[2] = "\u274C L\u2019API de trading PumpPortal refuse les requ\xEAtes venant d\u2019un navigateur : le mode live est impossible depuis Safari (le paper fonctionne).";
    }
    show();
  }
  boot().catch((e) => {
    document.body.innerHTML = `<p style="padding:24px">Erreur au d\xE9marrage : ${esc(e.message)}</p>`;
  });
})();
