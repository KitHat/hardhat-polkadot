const { expect } = require("chai");
const { ethers } = require('ethers');

describe("Example Test", function () {
    it("should pass a basic assertion", function () {
        const highSSignature =
            '0xe742ff452d41413616a5bf43fe15dd88294e983d3d36206c2712f39083d638bde0a0fc89be718fbc1033e1d30d78be1c68081562ed2e97af876f286f3453231d1b';
        expect(() => ethers.Signature.from(highSSignature)).to.throw('non-canonical s');
    });
});