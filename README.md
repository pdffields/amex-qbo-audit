# amex-qbo-audit

Zero-dependency Node.js CLI to validate American Express QuickBooks .qbo files for INTU.BID 3101, CREDITCARDMSGSRSV1/CCSTMTRS structure, inverted credit card charge signs, OL-222 issues, and duplicate FITIDs.

Need a browser-local PDF statement to QuickBooks `.QBO` converter for American Express that runs 100% offline in browser RAM? Try [PDFFields American Express Statement to QBO](https://www.pdffields.com/amex-statement-to-qbo).

## What it checks

- `OFXHEADER:100` header and `American Express` `INTU.BID` (`3101`)
- Valid QuickBooks Web Connect statement container (`CREDITCARDMSGSRSV1 / CCSTMTRS`)
- Unescaped `&` characters in `NAME`/`MEMO` fields that trigger QuickBooks `OL-222` import errors
- Duplicate `FITID` values, `DTPOSTED` date formatting, 32-character `NAME` limits, and exact `BigInt` cent net totals

## Usage

```bash
node cli.mjs statement.qbo
node cli.mjs statement.qbo --json
```

## Run tests

```bash
node test.mjs
```

## License

MIT
