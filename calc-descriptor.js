'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "it-affitto-notice",
  "revision": "1.0.0",
  "mode": "production",
  "templates": [
    "A",
    "D",
    "E"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "IT",
    "jurisdiction": "IT-National",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-15",
    "authority": "Agenzia delle Entrate · Legge 431/1998 & Legge 392/1978",
    "officialUrl": "https://www.agenziaentrate.gov.it/portale/web/guest/schede/fabbricatiterreni/registrazione-contratti-locazione/risoluzione-del-contratto",
    "checkedAt": "2026-12-31",
    "timeZone": "Europe/Rome",
    "sources": [
      "Agenzia delle Entrate: Risoluzione anticipata contratto di locazione — Modello RLI (Imposta di registro fissa €67; €0 esente in regime di cedolare secca; termine 30 giorni)",
      "Normattiva: Legge 9 dicembre 1998, n. 431 — Preavviso legale 6 mesi per contratti 4+4 (canone libero) e 3+2 (canone concordato)",
      "Normattiva: Legge 27 luglio 1978, n. 392, Art. 11 — Deposito cauzionale massimo 3 mensilità di canone"
    ],
    "exclusions": [
      "Excludes condo expenses (spese condominiali), utility transfers, stamp duty on original registration, and judicial disputes over gravi motivi"
    ],
    "assumptions": [
      "Residential leases in Italy (Legge 431/1998); notice received by landlord via Raccomandata A/R or PEC; contractual tenant notice may be shorter (1–6 months)"
    ]
  },
  "ruleSets": [
    {
      "id": "it-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "it2026"
    }
  ],
  "format": {
    "currency": "EUR",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "contractType",
      "type": "enum",
      "options": [
        "4_plus_4",
        "3_plus_2",
        "transitorio"
      ],
      "default": "4_plus_4",
      "privacy": "public",
      "required": true
    },
    {
      "id": "isCedolareSecca",
      "type": "boolean",
      "default": true,
      "privacy": "public",
      "required": true
    },
    {
      "id": "monthlyRentEur",
      "type": "money",
      "min": "100",
      "max": "50000000",
      "allowGrouping": false,
      "default": "1000.00",
      "privacy": "private",
      "required": true
    },
    {
      "id": "contractualNoticeMonths",
      "type": "integer",
      "min": "1",
      "max": "6",
      "allowGrouping": false,
      "default": "6",
      "privacy": "public",
      "required": true
    },
    {
      "id": "receiptDate",
      "type": "date",
      "default": "2026-01-15",
      "privacy": "public",
      "required": true
    }
  ],
  "presets": [
    {
      "id": "ordinary44",
      "kind": "synthetic",
      "values": {
        "contractType": "4_plus_4",
        "isCedolareSecca": "false",
        "monthlyRentEur": "1000.00",
        "contractualNoticeMonths": "6",
        "receiptDate": "2026-01-15"
      }
    },
    {
      "id": "cedolare44",
      "kind": "synthetic",
      "values": {
        "contractType": "4_plus_4",
        "isCedolareSecca": "true",
        "monthlyRentEur": "1000.00",
        "contractualNoticeMonths": "6",
        "receiptDate": "2026-01-15"
      }
    },
    {
      "id": "concordato32",
      "kind": "synthetic",
      "values": {
        "contractType": "3_plus_2",
        "isCedolareSecca": "true",
        "monthlyRentEur": "800.00",
        "contractualNoticeMonths": "3",
        "receiptDate": "2026-01-15"
      }
    },
    {
      "id": "rliMonthEnd",
      "kind": "synthetic",
      "values": {
        "contractType": "4_plus_4",
        "isCedolareSecca": "false",
        "monthlyRentEur": "1200.00",
        "contractualNoticeMonths": "6",
        "receiptDate": "2026-01-31"
      }
    }
  ],
  "params": {
    "it2026": {
      "rliTaxOrdinaryMinor": "6700",
      "rliTaxCedolareMinor": "0",
      "rliDeadlineDays": "30",
      "statutoryNoticeLongMonths": "6",
      "statutoryNoticeTransMonths": "3",
      "depositCapMonths": "3",
      "annualMonths": "12"
    }
  },
  "nodes": [
    {
      "id": "isTransitorio",
      "op": "logic.eq",
      "args": [
        "$in.contractType",
        {
          "literal": "transitorio"
        }
      ]
    },
    {
      "id": "statutoryDefaultNoticeRaw",
      "op": "logic.if",
      "args": [
        "$n.isTransitorio",
        "$p.statutoryNoticeTransMonths",
        "$p.statutoryNoticeLongMonths"
      ]
    },
    {
      "id": "statutoryDefaultNoticeMonths",
      "op": "math.add",
      "args": [
        "$n.statutoryDefaultNoticeRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "effectiveNoticeMonths",
      "op": "math.add",
      "args": [
        "$in.contractualNoticeMonths",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "isShorterThanStatutory",
      "op": "logic.lt",
      "args": [
        "$in.contractualNoticeMonths",
        "$n.statutoryDefaultNoticeMonths"
      ]
    },
    {
      "id": "rliTerminationTaxRaw",
      "op": "logic.if",
      "args": [
        "$in.isCedolareSecca",
        "$p.rliTaxCedolareMinor",
        "$p.rliTaxOrdinaryMinor"
      ]
    },
    {
      "id": "rliTerminationTaxEur",
      "op": "math.add",
      "args": [
        "$n.rliTerminationTaxRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "noticePeriodRentLiabilityEur",
      "op": "math.mul",
      "args": [
        "$in.monthlyRentEur",
        "$in.contractualNoticeMonths"
      ]
    },
    {
      "id": "totalEarlyTerminationCostEur",
      "op": "math.add",
      "args": [
        "$n.noticePeriodRentLiabilityEur",
        "$n.rliTerminationTaxEur"
      ]
    },
    {
      "id": "rliDeadlineDays",
      "op": "math.add",
      "args": [
        "$p.rliDeadlineDays",
        {
          "int": "0"
        }
      ],
      "requires": [
        "$in.receiptDate"
      ]
    },
    {
      "id": "maxLegalDepositEur",
      "op": "math.mul",
      "args": [
        "$in.monthlyRentEur",
        "$p.depositCapMonths"
      ]
    },
    {
      "id": "annualRentEur",
      "op": "math.mul",
      "args": [
        "$in.monthlyRentEur",
        "$p.annualMonths"
      ]
    },
    {
      "id": "cedolareSeccaApplied",
      "op": "logic.eq",
      "args": [
        "$in.isCedolareSecca",
        {
          "literal": true
        }
      ]
    }
  ],
  "outputs": [
    {
      "id": "rliTerminationTaxEur",
      "ref": "$n.rliTerminationTaxEur",
      "type": "money"
    },
    {
      "id": "noticePeriodRentLiabilityEur",
      "ref": "$n.noticePeriodRentLiabilityEur",
      "type": "money"
    },
    {
      "id": "totalEarlyTerminationCostEur",
      "ref": "$n.totalEarlyTerminationCostEur",
      "type": "money"
    },
    {
      "id": "rliDeadlineDays",
      "ref": "$n.rliDeadlineDays",
      "type": "integer"
    },
    {
      "id": "statutoryDefaultNoticeMonths",
      "ref": "$n.statutoryDefaultNoticeMonths",
      "type": "integer"
    },
    {
      "id": "effectiveNoticeMonths",
      "ref": "$n.effectiveNoticeMonths",
      "type": "integer"
    },
    {
      "id": "isShorterThanStatutory",
      "ref": "$n.isShorterThanStatutory",
      "type": "boolean"
    },
    {
      "id": "maxLegalDepositEur",
      "ref": "$n.maxLegalDepositEur",
      "type": "money"
    },
    {
      "id": "annualRentEur",
      "ref": "$n.annualRentEur",
      "type": "money"
    },
    {
      "id": "cedolareSeccaApplied",
      "ref": "$n.cedolareSeccaApplied",
      "type": "boolean"
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ],
    "mobileTabs": [
      "input",
      "result"
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "oracles": {
    "manifest": "tools/oracles/index.json",
    "required": [
      "O01",
      "O02",
      "O03",
      "O04",
      "O05",
      "O06",
      "O07",
      "O08",
      "O09",
      "O10"
    ]
  },
  "acceptance": {
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ],
    "print": true,
    "offline": true
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
