import assert from "node:assert/strict";
import { auditBankQbo } from "./cli.mjs";

const goodQbo = "OFXHEADER:100\nDATA:OFXSGML\n<OFX>\n<SIGNONMSGSRSV1><SONRS><INTU.BID>3101</INTU.BID></SONRS></SIGNONMSGSRSV1>\n<CREDITCARDMSGSRSV1><CCSTMTTRNRS><CCSTMTRS><CURDEF>USD</CURDEF><BANKTRANLIST>\n<STMTTRN><TRNTYPE>DEBIT</TRNTYPE><DTPOSTED>20261201</DTPOSTED><TRNAMT>-84.50</TRNAMT><FITID>A1</FITID><NAME>DELTA AIR</NAME></STMTTRN>\n<STMTTRN><TRNTYPE>DEBIT</TRNTYPE><DTPOSTED>20261202</DTPOSTED><TRNAMT>-22.10</TRNAMT><FITID>A2</FITID><NAME>COFFEE SHOP</NAME></STMTTRN>\n<STMTTRN><TRNTYPE>CREDIT</TRNTYPE><DTPOSTED>20261203</DTPOSTED><TRNAMT>100.00</TRNAMT><FITID>A3</FITID><NAME>AUTOPAY PAYMENT</NAME></STMTTRN>\n</BANKTRANLIST></CCSTMTRS></CCSTMTTRNRS></CREDITCARDMSGSRSV1>\n</OFX>";
const r1 = auditBankQbo(goodQbo);
assert.equal(r1.ok, true);
assert.equal(r1.intuBid, "3101");

const badAmp = goodQbo.replace("DELTA AIR", "AT&T STORE").replace("CLIENT DEPOSIT", "A&B SUPPLY");
const r2 = auditBankQbo(badAmp);
assert.equal(r2.ok, false);
assert.equal(r2.unescapedAmpersands, 1);

const badHeader = "<OFX></OFX>";
const r3 = auditBankQbo(badHeader);
assert.equal(r3.ok, false);

console.log("amex-qbo-audit tests: 3/3 passed");
