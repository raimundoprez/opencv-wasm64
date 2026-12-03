# opencv-wasm64

OpenCV compiled to WebAssembly 64-bit (`-m64` / `MEMORY64=1` + SIMD, single-file bundle) with full TypeScript definitions (`CV`, `Mat`, and DOM helpers such as `imread`, `imshow`, and `VideoCapture`).

- C++ function signatures for TypeScript are generated automatically by Emscripten (`--emit-tsd`) at compile time.
- Helper function signatures from `helpers.js` are hand-crafted and merged via module augmentation.

# Compilation Details

- Maximum Heap Size: 16 GB.
- SIMD included.
- Single-file bundle.
- emcc (Emscripten gcc/clang-like replacement + linker emulating GNU ld) 7.0.1
- clang version 24.0.0

# Usage

```typescript
import CVFactory, {type CV, type Mat} from 'opencv-wasm64';

async function runOpenCV() {
  const cv: CV = await CVFactory();

  const src: Mat = new cv.Mat(100, 100, cv.CV_8UC3);
  const gray: Mat = new cv.Mat();

  cv.cvtColor(src, gray, cv.COLOR_BGR2GRAY);
  console.log('Processed matrix size:', gray.rows, gray.cols);

  // Always free WASM heap memory manually
  src.delete();
  gray.delete();
}

runOpenCV();
```

# How To Build

## Requirements

- **[Emscripten SDK](https://emscripten.org/docs/getting_started/downloads.html)** (activated in your shell environment)
- **[Ninja](https://ninja-build.org/)** (available in your `PATH` or installed via `emsdk`)
- **[Python 3](https://www.python.org/)** (required by Emscripten and OpenCV's build scripts)
- **[CMake](https://cmake.org/)** (version 3.16 or higher)
- **[OpenCV source code](https://github.com/opencv/opencv/)**

## Instructions

### 1. **Configure Emscripten linker flags in OpenCV:**

Open `modules/js/CMakeLists.txt` inside the OpenCV source directory and replace the default memory flags:

```cmake
set(EMSCRIPTEN_LINK_FLAGS "${EMSCRIPTEN_LINK_FLAGS} -s TOTAL_MEMORY=128MB -s WASM_MEM_MAX=1GB -s ALLOW_MEMORY_GROWTH=1")
```

with:

```cmake
set(EMSCRIPTEN_LINK_FLAGS "${EMSCRIPTEN_LINK_FLAGS} -s TOTAL_MEMORY=128MB -s WASM_MEM_MAX=16GB -s ALLOW_MEMORY_GROWTH=1")
set(EMSCRIPTEN_LINK_FLAGS "${EMSCRIPTEN_LINK_FLAGS} -s EXPORT_ES6=1")
set(EMSCRIPTEN_LINK_FLAGS "${EMSCRIPTEN_LINK_FLAGS} --emit-tsd opencv_js.d.ts")
```

- **`-s WASM_MEM_MAX=16GB`**: Raises the maximum heap ceiling beyond the 4 GB 32-bit address limit enabled by `MEMORY64=1`.
- **`-s EXPORT_ES6=1`**: Wraps the generated JavaScript glue code as a native ES6 module (`export default`), allowing clean `import` statements in modern bundlers like Vite, Rollup, or Webpack without UMD/CommonJS workarounds.
- **`--emit-tsd opencv_js.d.ts`** *(optional)*: Instructs Emscripten to automatically inspect all Embind C++ bindings at link time and generate a matching TypeScript declaration file (`opencv_js.d.ts`). You can omit this flag if you do not need TypeScript definitions.

### 2. **Cast C++ constants from `long` to `int` in the generator template:**

In 64-bit WebAssembly (`-m64`), `long` is a 64-bit integer (`int64_t`), which Embind maps to JavaScript `BigInt` instead of `number`, breaking standard OpenCV numeric constants (such as `cv.CV_8UC3` or `cv.COLOR_BGR2GRAY`).

Open `modules/js/generator/templates.py` and update `const_template` to explicitly cast constants to `int`:

```python
const_template = Template("""
  constant("$js_name", static_cast<int>($value));
""")
```

### 3. **Open a terminal and configure your build environment:**

Activate the Emscripten SDK (`emsdk`) in your current shell session. If you enabled `--emit-tsd` in Step 1 and TypeScript (`tsc`) is not installed globally, make sure its binary directory is also available in your `PATH`:

**Linux / macOS:**

```bash
source /path/to/emsdk/emsdk_env.sh
# Optional (required for --emit-tsd if tsc is not global):
export PATH="$PATH:/path/to/node_modules/.bin"
```

**Windows (CMD):**

```bat
C:\path\to\emsdk\emsdk_env.bat
:: Optional (required for --emit-tsd if tsc is not global):
set PATH=%PATH%;C:\path\to\node_modules\.bin
```

### 4. **Configure and build OpenCV.js for WebAssembly 64-bit:**

Navigate to the parent directory containing the extracted `opencv-5.1.0` source folder, generate the Ninja build files with 64-bit WebAssembly (`-m64`) and SIMD enabled, and compile `opencv.js`:

```bash
python opencv-5.1.0/platforms/js/build_js.py build_wasm64 --config_only --cmake_option="-G Ninja" --build_flags="-m64" --build_wasm --simd
cd build_wasm64
ninja opencv.js
```

Once the build finishes, the generated `opencv_js.js` (with embedded WASM) and `opencv_js.d.ts` files will be located inside `build_wasm64/bin/`.

### 5. **Update the exported factory type in `opencv_js.d.ts`:**

Open `build_wasm64/bin/opencv_js.d.ts`, scroll to the bottom of the file, and replace the default `MainModule` export declaration with `CV` and `CVFactory` so the module exports a strongly-typed factory function:

```ts
export type CV = WasmModule & typeof RuntimeExports & EmbindModule;
export default function CVFactory (options?: unknown): Promise<CV>;
```

### 6. **Include the custom helper declarations (`index.d.ts` and `helpers.d.ts`):**

Copy `dist/index.d.ts` and `dist/helpers.d.ts` from this repository into the same output directory alongside `opencv_js.js` and `opencv_js.d.ts` to expose full TypeScript definitions for OpenCV's JavaScript DOM/canvas helpers (`imread`, `imshow`, `VideoCapture`, etc.).

# License

OpenCV is licensed under the [Apache-2.0 License](https://www.apache.org/licenses/LICENSE-2.0).
