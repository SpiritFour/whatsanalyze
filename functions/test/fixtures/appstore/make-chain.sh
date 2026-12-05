#!/bin/sh
# Makes the made-up certificate chain test/appstore.test.mjs signs with:
# a root, an intermediate and a leaf carrying the extensions Apple's
# StoreKit chain has (1.2.840.113635.100.6.2.1 on the intermediate,
# 1.2.840.113635.100.6.11.1 on the leaf), so Apple's verifier accepts it
# when given this root. Nothing here is Apple's; the keys are test-only.
# A second root ("other-root") signs nothing the tests trust.
#
# The tests run it into a temporary folder each time, so no private key,
# even a test one, is committed:  make-chain.sh <out-dir>
set -eu
mkdir -p "$1"
cd "$1"
days=36500
key() { openssl ecparam -name prime256v1 -genkey -noout -out "$1"; }

key root.key
openssl req -x509 -new -key root.key -sha256 -days $days -subj "/CN=Test Root CA - not Apple/O=WhatsAnalyze tests" \
  -addext "basicConstraints=critical,CA:true" -addext "keyUsage=critical,keyCertSign,cRLSign" -out root.pem

key intermediate.key
openssl req -new -key intermediate.key -subj "/CN=Test Intermediate - not Apple/O=WhatsAnalyze tests" -out intermediate.csr
printf 'basicConstraints=critical,CA:true\nkeyUsage=critical,keyCertSign,cRLSign\n1.2.840.113635.100.6.2.1=ASN1:NULL\n' > intermediate.ext
openssl x509 -req -in intermediate.csr -CA root.pem -CAkey root.key -CAcreateserial -sha256 -days $days -extfile intermediate.ext -out intermediate.pem

key leaf.key
openssl req -new -key leaf.key -subj "/CN=Test StoreKit signer - not Apple/O=WhatsAnalyze tests" -out leaf.csr
printf 'basicConstraints=critical,CA:false\nkeyUsage=critical,digitalSignature\n1.2.840.113635.100.6.11.1=ASN1:NULL\n' > leaf.ext
openssl x509 -req -in leaf.csr -CA intermediate.pem -CAkey intermediate.key -CAcreateserial -sha256 -days $days -extfile leaf.ext -out leaf.pem

key other-root.key
openssl req -x509 -new -key other-root.key -sha256 -days $days -subj "/CN=Test Root CA - not Apple/O=WhatsAnalyze tests" \
  -addext "basicConstraints=critical,CA:true" -out other-root.pem

rm -f *.csr *.ext *.srl root.key intermediate.key other-root.key
