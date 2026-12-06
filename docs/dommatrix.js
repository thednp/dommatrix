/*! @thednp/dommatrix v3.1.7 | thednp © 2026 | MIT-License */
(function (e, t) {
  typeof exports == `object` && typeof module < `u`
    ? (module.exports = t())
    : typeof define == `function` && define.amd
      ? define([], t)
      : ((e = typeof globalThis < `u` ? globalThis : e || self), (e.CSSMatrix = t()));
})(this, function () {
  var e = `3.1.7`;
  let t = Object.keys({
      a: 1,
      b: 0,
      c: 0,
      d: 1,
      e: 0,
      f: 0,
      m11: 1,
      m12: 0,
      m13: 0,
      m14: 0,
      m21: 0,
      m22: 1,
      m23: 0,
      m24: 0,
      m31: 0,
      m32: 0,
      m33: 1,
      m34: 0,
      m41: 0,
      m42: 0,
      m43: 0,
      m44: 1,
      is2D: !0,
      isIdentity: !0,
    }),
    n = (e) =>
      (e instanceof Float64Array ||
        e instanceof Float32Array ||
        (Array.isArray(e) && e.every((e) => typeof e == `number`))) &&
      [6, 16].some((t) => e.length === t),
    r = (e) =>
      (typeof DOMMatrix < `u` && e instanceof DOMMatrix) ||
      e instanceof S ||
      (typeof e == `object` && t.every((t) => e && t in e)),
    i = (e, t) => {
      if (!n(e))
        throw TypeError(
          `CSSMatrix: "${Array.from(e).join(`,`)}" must be an array with 6/16 numbers.`,
        );
      if (e.length === 16) {
        let [n, r, i, o, s, c, l, u, d, f, p, m, h, g, _, v] = e;
        return a(t ?? new S(), n, r, i, o, s, c, l, u, d, f, p, m, h, g, _, v);
      }
      let [r, i, o, s, c, l] = e;
      return a(t ?? new S(), r, i, 0, 0, o, s, 0, 0, 0, 0, 1, 0, c, l, 0, 1);
    },
    a = (e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g) => (
      (e.m11 = t),
      (e.a = t),
      (e.m21 = a),
      (e.c = a),
      (e.m31 = l),
      (e.m41 = p),
      (e.e = p),
      (e.m12 = n),
      (e.b = n),
      (e.m22 = o),
      (e.d = o),
      (e.m32 = u),
      (e.m42 = m),
      (e.f = m),
      (e.m13 = r),
      (e.m23 = s),
      (e.m33 = d),
      (e.m43 = h),
      (e.m14 = i),
      (e.m24 = c),
      (e.m34 = f),
      (e.m44 = g),
      e
    ),
    o = (e, t, n, r, i, o, s, c, l, u, d, f, p, m, h, g) =>
      a(new S(), e, t, n, r, i, o, s, c, l, u, d, f, p, m, h, g),
    s = (e, t) => {
      if (r(e))
        return a(
          t ?? new S(),
          e.m11,
          e.m12,
          e.m13,
          e.m14,
          e.m21,
          e.m22,
          e.m23,
          e.m24,
          e.m31,
          e.m32,
          e.m33,
          e.m34,
          e.m41,
          e.m42,
          e.m43,
          e.m44,
        );
      throw TypeError(
        `CSSMatrix: "${JSON.stringify(e)}" is not a DOMMatrix / CSSMatrix / JSON compatible object.`,
      );
    },
    c = { deg: 1, grad: 0.9, rad: 180 / Math.PI, turn: 360 },
    l = (e) => {
      let t = /^(.*?)(deg|grad|rad|turn)$/i.exec(e);
      if (!t) return parseFloat(e);
      let n = parseFloat(t[1]);
      return Number.isNaN(n) ? NaN : n * c[t[2].toLowerCase()];
    },
    u = (e) => typeof e == `number` && !Number.isNaN(e),
    d = (e) => {
      if (typeof e != `string`)
        throw TypeError(`CSSMatrix: "${JSON.stringify(e)}" is not a string.`);
      let t = String(e).replace(/\s/g, ``),
        n = new S(),
        r = `CSSMatrix: invalid transform string "${e}"`,
        a = /([\w-]+)\(([^)]*)\)/g,
        o = 0,
        s;
      for (; (s = a.exec(t));) {
        let e = s[1],
          t = s[2];
        if (((o += s[0].length), !t)) throw TypeError(r);
        let a = t.split(`,`).map(l),
          [c, d, f, p] = a,
          m = [c, d, f],
          h = [c, d, f, p];
        if (e === `perspective` && u(c) && [d, f].every((e) => e === void 0)) {
          if (c < 0) throw TypeError(r);
          n.m34 = -1 / Math.max(c, 1);
        } else if (
          e.includes(`matrix`) &&
          [6, 16].includes(a.length) &&
          a.every((e) => !Number.isNaN(+e))
        ) {
          let e = a.map((e) => (Math.abs(e) < 1e-6 ? 0 : e));
          n.multiplySelf(i(e));
        } else if (e === `translate3d` && m.every(u)) n.translateSelf(c, d, f);
        else if (e === `translate` && u(c) && (d === void 0 || u(d)) && f === void 0)
          n.translateSelf(c, d ?? 0, 0);
        else if (e === `rotate3d` && h.every(u)) n.rotateAxisAngleSelf(c, d, f, p);
        else if (e === `rotate` && u(c) && [d, f].every((e) => e === void 0)) n.rotateSelf(0, 0, c);
        else if (e === `scale3d` && m.every(u)) n.scaleSelf(c, d, f);
        else if (e === `scale` && u(c) && (d === void 0 || u(d)) && f === void 0)
          n.scaleSelf(c, d ?? c, 1);
        else if (e === `skew` && u(c) && (d === void 0 || u(d)) && f === void 0)
          n.skewSelf(c, d ?? 0);
        else if (
          [`translate`, `rotate`, `scale`, `skew`].some((t) => e.includes(t)) &&
          /[XYZ]/.test(e) &&
          u(c) &&
          [d, f].every((e) => e === void 0)
        ) {
          if (e === `skewX` || e === `skewY`) n[e === `skewX` ? `skewXSelf` : `skewYSelf`](c);
          else {
            let t = e.replace(/[XYZ]/, ``),
              r = e.replace(t, ``),
              i = [`X`, `Y`, `Z`].indexOf(r),
              a = +(t === `scale`),
              o = t + `Self`,
              s = [i === 0 ? c : a, i === 1 ? c : a, i === 2 ? c : a];
            n[o](...s);
          }
        } else throw TypeError(r);
      }
      if (o !== t.length) throw TypeError(r);
      return n;
    },
    f = (e, t) =>
      t
        ? [e.a, e.b, e.c, e.d, e.e, e.f]
        : [
            e.m11,
            e.m12,
            e.m13,
            e.m14,
            e.m21,
            e.m22,
            e.m23,
            e.m24,
            e.m31,
            e.m32,
            e.m33,
            e.m34,
            e.m41,
            e.m42,
            e.m43,
            e.m44,
          ],
    p = (e, t, n) => {
      let r = new S();
      return ((r.m41 = e), (r.e = e), (r.m42 = t), (r.f = t), (r.m43 = n), r);
    },
    m = (e, t, n) => {
      let r = new S(),
        i = Math.PI / 180,
        a = e * i,
        o = t * i,
        s = n * i,
        c = Math.cos(a),
        l = -Math.sin(a),
        u = Math.cos(o),
        d = -Math.sin(o),
        f = Math.cos(s),
        p = -Math.sin(s),
        m = u * f,
        h = -u * p;
      ((r.m11 = m), (r.a = m), (r.m12 = h), (r.b = h), (r.m13 = d));
      let g = l * d * f + c * p;
      ((r.m21 = g), (r.c = g));
      let _ = c * f - l * d * p;
      return (
        (r.m22 = _),
        (r.d = _),
        (r.m23 = -l * u),
        (r.m31 = l * p - c * d * f),
        (r.m32 = l * f + c * d * p),
        (r.m33 = c * u),
        r
      );
    },
    h = (e = 0, t = 0, n = 0, r = 0) => {
      let i = new S(),
        a = Math.sqrt(e * e + t * t + n * n);
      if (a === 0) return i;
      let o = e / a,
        s = t / a,
        c = n / a,
        l = (Math.PI / 360) * r,
        u = Math.sin(l),
        d = Math.cos(l),
        f = u * u,
        p = o * o,
        m = s * s,
        h = c * c,
        g = 1 - 2 * (m + h) * f;
      ((i.m11 = g), (i.a = g));
      let _ = 2 * (o * s * f + c * u * d);
      ((i.m12 = _), (i.b = _), (i.m13 = 2 * (o * c * f - s * u * d)));
      let v = 2 * (s * o * f - c * u * d);
      ((i.m21 = v), (i.c = v));
      let y = 1 - 2 * (h + p) * f;
      return (
        (i.m22 = y),
        (i.d = y),
        (i.m23 = 2 * (s * c * f + o * u * d)),
        (i.m31 = 2 * (c * o * f + s * u * d)),
        (i.m32 = 2 * (c * s * f - o * u * d)),
        (i.m33 = 1 - 2 * (p + m) * f),
        i
      );
    },
    g = (e, t, n) => {
      let r = new S();
      return ((r.m11 = e), (r.a = e), (r.m22 = t), (r.d = t), (r.m33 = n), r);
    },
    _ = (e, t) => {
      let n = new S();
      if (e) {
        let t = (e * Math.PI) / 180,
          r = Math.tan(t);
        ((n.m21 = r), (n.c = r));
      }
      if (t) {
        let e = (t * Math.PI) / 180,
          r = Math.tan(e);
        ((n.m12 = r), (n.b = r));
      }
      return n;
    },
    v = (e) => _(e, 0),
    y = (e) => _(0, e),
    b = (e, t, n) => {
      let r = t.m11 * e.m11 + t.m12 * e.m21 + t.m13 * e.m31 + t.m14 * e.m41,
        i = t.m11 * e.m12 + t.m12 * e.m22 + t.m13 * e.m32 + t.m14 * e.m42,
        a = t.m11 * e.m13 + t.m12 * e.m23 + t.m13 * e.m33 + t.m14 * e.m43,
        o = t.m11 * e.m14 + t.m12 * e.m24 + t.m13 * e.m34 + t.m14 * e.m44,
        s = t.m21 * e.m11 + t.m22 * e.m21 + t.m23 * e.m31 + t.m24 * e.m41,
        c = t.m21 * e.m12 + t.m22 * e.m22 + t.m23 * e.m32 + t.m24 * e.m42,
        l = t.m21 * e.m13 + t.m22 * e.m23 + t.m23 * e.m33 + t.m24 * e.m43,
        u = t.m21 * e.m14 + t.m22 * e.m24 + t.m23 * e.m34 + t.m24 * e.m44,
        d = t.m31 * e.m11 + t.m32 * e.m21 + t.m33 * e.m31 + t.m34 * e.m41,
        f = t.m31 * e.m12 + t.m32 * e.m22 + t.m33 * e.m32 + t.m34 * e.m42,
        p = t.m31 * e.m13 + t.m32 * e.m23 + t.m33 * e.m33 + t.m34 * e.m43,
        m = t.m31 * e.m14 + t.m32 * e.m24 + t.m33 * e.m34 + t.m34 * e.m44,
        h = t.m41 * e.m11 + t.m42 * e.m21 + t.m43 * e.m31 + t.m44 * e.m41,
        g = t.m41 * e.m12 + t.m42 * e.m22 + t.m43 * e.m32 + t.m44 * e.m42,
        _ = t.m41 * e.m13 + t.m42 * e.m23 + t.m43 * e.m33 + t.m44 * e.m43,
        v = t.m41 * e.m14 + t.m42 * e.m24 + t.m43 * e.m34 + t.m44 * e.m44;
      return (
        (n.m11 = r),
        (n.a = r),
        (n.m21 = s),
        (n.c = s),
        (n.m31 = d),
        (n.m41 = h),
        (n.e = h),
        (n.m12 = i),
        (n.b = i),
        (n.m22 = c),
        (n.d = c),
        (n.m32 = f),
        (n.m42 = g),
        (n.f = g),
        (n.m13 = a),
        (n.m23 = l),
        (n.m33 = p),
        (n.m43 = _),
        (n.m14 = o),
        (n.m24 = u),
        (n.m34 = m),
        (n.m44 = v),
        n
      );
    },
    x = (e, t) => b(e, t, new S());
  var S = class {
    static version = e;
    static Translate = p;
    static Rotate = m;
    static RotateAxisAngle = h;
    static Scale = g;
    static SkewX = v;
    static SkewY = y;
    static Skew = _;
    static Multiply = x;
    static fromArray = i;
    static fromMatrix = s;
    static fromString = d;
    static toArray = f;
    static isCompatibleArray = n;
    static isCompatibleObject = r;
    constructor(e) {
      if (e) {
        if (typeof e == `string` && e.length && e !== `none`) return d(e);
        if (Array.isArray(e) || e instanceof Float64Array || e instanceof Float32Array) return i(e);
        if (typeof e == `object`) return s(e);
      }
      return (
        (this.a = 1),
        (this.b = 0),
        (this.c = 0),
        (this.d = 1),
        (this.e = 0),
        (this.f = 0),
        (this.m11 = 1),
        (this.m12 = 0),
        (this.m13 = 0),
        (this.m14 = 0),
        (this.m21 = 0),
        (this.m22 = 1),
        (this.m23 = 0),
        (this.m24 = 0),
        (this.m31 = 0),
        (this.m32 = 0),
        (this.m33 = 1),
        (this.m34 = 0),
        (this.m41 = 0),
        (this.m42 = 0),
        (this.m43 = 0),
        (this.m44 = 1),
        this
      );
    }
    get isIdentity() {
      return (
        this.m11 === 1 &&
        this.m12 === 0 &&
        this.m13 === 0 &&
        this.m14 === 0 &&
        this.m21 === 0 &&
        this.m22 === 1 &&
        this.m23 === 0 &&
        this.m24 === 0 &&
        this.m31 === 0 &&
        this.m32 === 0 &&
        this.m33 === 1 &&
        this.m34 === 0 &&
        this.m41 === 0 &&
        this.m42 === 0 &&
        this.m43 === 0 &&
        this.m44 === 1
      );
    }
    get is2D() {
      return (
        this.m31 === 0 &&
        this.m32 === 0 &&
        this.m33 === 1 &&
        this.m34 === 0 &&
        this.m43 === 0 &&
        this.m44 === 1
      );
    }
    setMatrixValue(e) {
      if (typeof e == `string` && e.length && e !== `none`) {
        let t = d(e);
        return a(
          this,
          t.m11,
          t.m12,
          t.m13,
          t.m14,
          t.m21,
          t.m22,
          t.m23,
          t.m24,
          t.m31,
          t.m32,
          t.m33,
          t.m34,
          t.m41,
          t.m42,
          t.m43,
          t.m44,
        );
      }
      return Array.isArray(e) || e instanceof Float64Array || e instanceof Float32Array
        ? i(e, this)
        : typeof e == `object`
          ? s(e, this)
          : this;
    }
    toFloat32Array(e) {
      return e
        ? new Float32Array([this.a, this.b, this.c, this.d, this.e, this.f])
        : new Float32Array([
            this.m11,
            this.m12,
            this.m13,
            this.m14,
            this.m21,
            this.m22,
            this.m23,
            this.m24,
            this.m31,
            this.m32,
            this.m33,
            this.m34,
            this.m41,
            this.m42,
            this.m43,
            this.m44,
          ]);
    }
    toFloat64Array(e) {
      return e
        ? new Float64Array([this.a, this.b, this.c, this.d, this.e, this.f])
        : new Float64Array([
            this.m11,
            this.m12,
            this.m13,
            this.m14,
            this.m21,
            this.m22,
            this.m23,
            this.m24,
            this.m31,
            this.m32,
            this.m33,
            this.m34,
            this.m41,
            this.m42,
            this.m43,
            this.m44,
          ]);
    }
    toString() {
      let { is2D: e } = this,
        t = this.toFloat64Array(e).join(`, `);
      return `${e ? `matrix` : `matrix3d`}(${t})`;
    }
    toJSON() {
      let { is2D: e, isIdentity: t } = this;
      return {
        a: this.a,
        b: this.b,
        c: this.c,
        d: this.d,
        e: this.e,
        f: this.f,
        m11: this.m11,
        m12: this.m12,
        m13: this.m13,
        m14: this.m14,
        m21: this.m21,
        m22: this.m22,
        m23: this.m23,
        m24: this.m24,
        m31: this.m31,
        m32: this.m32,
        m33: this.m33,
        m34: this.m34,
        m41: this.m41,
        m42: this.m42,
        m43: this.m43,
        m44: this.m44,
        is2D: e,
        isIdentity: t,
      };
    }
    multiply(e) {
      return x(this, e);
    }
    translate(e, t, n) {
      let r = t ?? 0,
        i = n ?? 0,
        {
          m11: a,
          m12: s,
          m13: c,
          m14: l,
          m21: u,
          m22: d,
          m23: f,
          m24: p,
          m31: m,
          m32: h,
          m33: g,
          m34: _,
          m41: v,
          m42: y,
          m43: b,
          m44: x,
        } = this,
        S = e * a + r * u + i * m + v,
        C = e * s + r * d + i * h + y,
        w = e * c + r * f + i * g + b,
        T = e * l + r * p + i * _ + x;
      return o(a, s, c, l, u, d, f, p, m, h, g, _, S, C, w, T);
    }
    scale(e, t, n) {
      let r = t ?? e,
        i = n ?? 1,
        { m41: a, m42: s, m43: c, m44: l } = this;
      return o(
        this.m11 * e,
        this.m12 * e,
        this.m13 * e,
        this.m14 * e,
        this.m21 * r,
        this.m22 * r,
        this.m23 * r,
        this.m24 * r,
        this.m31 * i,
        this.m32 * i,
        this.m33 * i,
        this.m34 * i,
        a,
        s,
        c,
        l,
      );
    }
    rotate(e, t, n) {
      let r = e,
        i = t || 0,
        a = n || 0;
      return (
        typeof e == `number` && t === void 0 && n === void 0 && ((a = r), (r = 0), (i = 0)),
        this.multiply(m(r, i, a))
      );
    }
    rotateAxisAngle(e = 0, t = 0, n = 0, r = 0) {
      if ([e, t, n, r].some((e) => !Number.isFinite(e)))
        throw TypeError(`CSSMatrix: expecting 4 values`);
      return Math.sqrt(e * e + t * t + n * n) === 0 ? s(this) : this.multiply(h(e, t, n, r));
    }
    skewX(e) {
      return this.skew(e, 0);
    }
    skewY(e) {
      return this.skew(0, e);
    }
    skew(e, t) {
      let n = e ? Math.tan((e * Math.PI) / 180) : 0,
        r = t ? Math.tan((t * Math.PI) / 180) : 0,
        { m11: i, m12: a, m13: s, m14: c, m21: l, m22: u, m23: d, m24: f } = this;
      return o(
        i + r * l,
        a + r * u,
        s + r * d,
        c + r * f,
        n * i + l,
        n * a + u,
        n * s + d,
        n * c + f,
        this.m31,
        this.m32,
        this.m33,
        this.m34,
        this.m41,
        this.m42,
        this.m43,
        this.m44,
      );
    }
    multiplySelf(e) {
      return (b(this, e, this), this);
    }
    translateSelf(e, t, n) {
      let r = t ?? 0,
        i = n ?? 0,
        {
          m11: a,
          m12: o,
          m13: s,
          m14: c,
          m21: l,
          m22: u,
          m23: d,
          m24: f,
          m31: p,
          m32: m,
          m33: h,
          m34: g,
          m41: _,
          m42: v,
          m43: y,
          m44: b,
        } = this,
        x = e * a + r * l + i * p + _,
        S = e * o + r * u + i * m + v,
        C = e * s + r * d + i * h + y,
        w = e * c + r * f + i * g + b;
      return (
        (this.m41 = x),
        (this.e = x),
        (this.m42 = S),
        (this.f = S),
        (this.m43 = C),
        (this.m44 = w),
        this
      );
    }
    scaleSelf(e, t, n) {
      let r = t ?? e,
        i = n ?? 1;
      return (
        (this.m11 *= e),
        (this.a *= e),
        (this.m12 *= e),
        (this.b *= e),
        (this.m13 *= e),
        (this.m14 *= e),
        (this.m21 *= r),
        (this.c *= r),
        (this.m22 *= r),
        (this.d *= r),
        (this.m23 *= r),
        (this.m24 *= r),
        (this.m31 *= i),
        (this.m32 *= i),
        (this.m33 *= i),
        (this.m34 *= i),
        this
      );
    }
    rotateSelf(e, t, n) {
      let r = e,
        i = t || 0,
        a = n || 0;
      return (
        typeof e == `number` && t === void 0 && n === void 0 && ((a = r), (r = 0), (i = 0)),
        this.multiplySelf(m(r, i, a))
      );
    }
    rotateAxisAngleSelf(e = 0, t = 0, n = 0, r = 0) {
      if ([e, t, n, r].some((e) => !Number.isFinite(e)))
        throw TypeError(`CSSMatrix: expecting 4 values`);
      return Math.sqrt(e * e + t * t + n * n) === 0 ? this : this.multiplySelf(h(e, t, n, r));
    }
    skewXSelf(e) {
      return this.skewSelf(e, 0);
    }
    skewYSelf(e) {
      return this.skewSelf(0, e);
    }
    skewSelf(e, t) {
      let n = e ? Math.tan((e * Math.PI) / 180) : 0,
        r = t ? Math.tan((t * Math.PI) / 180) : 0,
        { m11: i, m12: a, m13: o, m14: s, m21: c, m22: l, m23: u, m24: d } = this,
        f = i + r * c,
        p = a + r * l,
        m = o + r * u,
        h = s + r * d,
        g = n * i + c,
        _ = n * a + l,
        v = n * o + u,
        y = n * s + d;
      return (
        (this.m11 = f),
        (this.a = f),
        (this.m12 = p),
        (this.b = p),
        (this.m13 = m),
        (this.m14 = h),
        (this.m21 = g),
        (this.c = g),
        (this.m22 = _),
        (this.d = _),
        (this.m23 = v),
        (this.m24 = y),
        this
      );
    }
    transformPoint(e) {
      let t = this.m11 * e.x + this.m21 * e.y + this.m31 * e.z + this.m41 * e.w,
        n = this.m12 * e.x + this.m22 * e.y + this.m32 * e.z + this.m42 * e.w,
        r = this.m13 * e.x + this.m23 * e.y + this.m33 * e.z + this.m43 * e.w,
        i = this.m14 * e.x + this.m24 * e.y + this.m34 * e.z + this.m44 * e.w;
      return typeof DOMPoint < `u` && e instanceof DOMPoint
        ? new DOMPoint(t, n, r, i)
        : { x: t, y: n, z: r, w: i };
    }
  };
  return S;
});
//# sourceMappingURL=dommatrix.js.map
