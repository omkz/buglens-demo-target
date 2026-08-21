# BugLens Demo Target

> A deliberately buggy checkout demo used for BugLens end-to-end testing.

## Setup

```bash
pnpm install
pnpm dev
```

Open [http://localhost:4000](http://localhost:4000).

## Checkout behavior

Expected behavior:

```text
/cart
→ click Checkout
→ should navigate to /checkout
```

Current observed behavior:

```text
/cart
→ click Checkout
→ remains on /cart
```
