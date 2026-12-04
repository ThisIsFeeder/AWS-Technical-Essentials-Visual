# Third-party notices

AWS Technical Essentials is Copyright (c) 2026 Sovannareach, all rights reserved (see `LICENSE`). It
includes or uses the third-party material below, which stays under its own licence.

## 1. Engine code (MIT)

Portions of the diagram engine, user interface and test tooling in this project are derived from earlier
MIT-licensed software. The original licence notice is reproduced below, as the licence requires.

    MIT License

    Copyright (c) 2026 André Luiz

    Permission is hereby granted, free of charge, to any person obtaining a copy
    of this software and associated documentation files (the "Software"), to deal
    in the Software without restriction, including without limitation the rights
    to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
    copies of the Software, and to permit persons to whom the Software is
    furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in all
    copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
    OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
    SOFTWARE.

## 2. Development dependencies (not shipped to learners)

| Package | Version | Licence |
| --- | --- | --- |
| `@playwright/test` (Playwright), Portions Copyright (c) Microsoft Corporation, Portions Copyright 2017 Google Inc. | 1.63.0 | Apache License 2.0 |
| `@fontsource/jetbrains-mono`, Copyright 2020 The JetBrains Mono Project Authors (<https://github.com/JetBrains/JetBrainsMono>) | 5.3.0 | SIL Open Font License 1.1 |

The full licence texts are in `node_modules/@playwright/test/LICENSE` and
`node_modules/@fontsource/jetbrains-mono/LICENSE` after `npm install`.

## 3. Fonts loaded from Google Fonts

`index.html` loads these families from Google Fonts at run time. They are not bundled in this repository.
Each is licensed under the SIL Open Font License 1.1 (<https://openfontlicense.org>), according to the
Google Fonts catalogue metadata.

- Inter
- Barlow Semi Condensed
- Noto Sans Khmer
- JetBrains Mono
