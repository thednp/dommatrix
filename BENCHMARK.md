# Benchmark

Two benchmark suites run headless Chromium via Vitest and gate CI with **parity assertions** (output must be identical within `1e-9`), while the timings are reported only:

- `pnpm bench` — `test/dommatrix.bench.test.ts`, current implementation vs a `test/fixtures/index-3.0.x.ts` snapshot of the previous series
- `pnpm bench:native` — `test/native.bench.test.ts`, current implementation vs the browser's native `DOMMatrix`

Measurements are skipped under coverage (istanbul instrumentation distorts timings) and use interleaved sampling — both implementations are alternated per sample and medians are reported, so the ratios are noise-floor-corrected (identical files measure ~0.92–1.09x). Results are also stored on `globalThis.__CSSMATRIX_BENCH__` / `__CSSMATRIX_NATIVE_BENCH__` for inspection in `pnpm test-ui` devtools, since browser `console.table` output is not forwarded to the terminal.

The tables below report the median of two interleaved runs on headless Chromium, generated with `pnpm bench:docs` into `test/fixtures/bench-results.json`. Ratios above 1 mean the shim is faster.

<!-- b-updated -->

Last updated: **2026-12-04**.

<!-- /b-updated -->

## vs 3.0.x (previous series)

Ratio = 3.1.x ops/s ÷ 3.0.x ops/s.

<!-- b1 -->

**Large wins (6.4x–91x)**:

| Operation       | Ratio | Operation    | Ratio |
| --------------- | ----- | ------------ | ----- |
| `fromMatrix`    | ~6.4x | `multiply`   | ~6.8x |
| `multiplySelf`  | ~17x  | `translate`  | ~13x  |
| `translateSelf` | ~50x  | `rotateSelf` | ~13x  |
| `scale`         | ~13x  | `scaleSelf`  | ~63x  |
| `skew`          | ~13x  | `skewSelf`   | ~91x  |
| `toJSON`        | ~6.8x |              |       |     |

**Moderate wins (2.2x–5.5x)**:

| Operation                       | Ratio | Operation                         | Ratio |
| ------------------------------- | ----- | --------------------------------- | ----- |
| `new CSSMatrix(transform list)` | ~2.2x | `setMatrixValue (transform list)` | ~2.5x |
| `rotate`                        | ~5.5x | `rotateAxisAngle`                 | ~4.1x |

**Mild wins (1.1x–1.4x)**:

| Operation                  | Ratio |
| -------------------------- | ----- |
| `new CSSMatrix()`          | ~1.1x |
| `new CSSMatrix(matrix 2D)` | ~1.3x |
| `setMatrixValue (array)`   | ~1.4x |
| `toFloat32Array`           | ~1.2x |

**At parity (0.78x–1.1x)** — unchanged code paths, no regression:

`new CSSMatrix(matrix3d)`, `fromArray`, `transformPoint`, `toString`, `is2D + isIdentity` (~0.78x–1.1x).

<!-- /b1 -->

## vs native `DOMMatrix`

Ratio = shim ops/s ÷ native ops/s.

<!-- b2 -->

**Shim faster (1.3x–164x)**:

| Operation                         | Ratio | Operation               | Ratio |
| --------------------------------- | ----- | ----------------------- | ----- |
| `new Matrix()`                    | ~164x | `new Matrix(matrix 2D)` | ~2.4x |
| `new Matrix(transform list)`      | ~1.8x | `new Matrix(matrix3d)`  | ~1.3x |
| `static from values`              | ~8.5x | `fromMatrix`            | ~3.4x |
| `setMatrixValue (transform list)` | ~3.2x | `multiply`              | ~3.6x |
| `multiplySelf`                    | ~49x  | `translate`             | ~3.3x |
| `translateSelf`                   | ~48x  | `rotate`                | ~2.9x |
| `rotateSelf`                      | ~8.5x | `rotateAxisAngle`       | ~9.0x |
| `scale`                           | ~3.7x | `scaleSelf`             | ~35x  |
| `skewX`                           | ~3.7x | `skewXSelf`             | ~38x  |
| `transformPoint`                  | ~11x  | `toJSON`                | ~1.8x |
| `is2D + isIdentity`               | ~1.8x |                         |       |     |

_¹ measured as construct + `toJSON()`; native's `toJSON()` is a slow JS↔C++ bridge that dominates this row._

**Native faster**:

| Operation  | Ratio                        |
| ---------- | ---------------------------- |
| `toString` | ~0.82x (native ~1.2x faster) |

**At parity** — noise-floor territory (identical files measure ~0.92–1.09x):

`toFloat32Array` (~0.99x–0.99x).

<!-- /b2 -->

The shim wins construction, mutation-heavy operations and point transforms because V8 fully optimizes the plain-JS hot paths, while native `DOMMatrix` pays a C++ call per property access and per Web IDL argument/result conversion. Native C++ wins only where the operation itself is the whole cost: serialization (`toString`).
