/* eslint-disable */
export const CATALOG_VERSION = "1.4.0" as const;
export const ENGINE_MIN_VERSION = "0.2.0" as const;
export const FORMULAS = [
  {
    "id": "chem.molarity",
    "name_pl": "Molarność: M = n / V_L",
    "category": "chem",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "solutions",
      "concentration"
    ],
    "forms": {
      "M": "n/V"
    },
    "variables": {
      "M": {
        "kind": "concentration",
        "unit": "mol/L"
      },
      "n": {
        "kind": "amount",
        "unit": "mol",
        "min": 0
      },
      "V": {
        "kind": "volume",
        "unit": "L",
        "min": 1e-06
      }
    },
    "tests": [
      {
        "solve": "M",
        "input": {
          "n": 0.5,
          "V": 1
        },
        "expect": {
          "M": 0.5
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "chem.dilution.c2",
    "name_pl": "Rozcieńczenie: C2 = C1*V1/V2 (C1V1=C2V2)",
    "category": "chem",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "solutions",
      "dilution"
    ],
    "forms": {
      "C2": "C1*V1/V2"
    },
    "variables": {
      "C2": {
        "kind": "concentration",
        "unit": "mol/L"
      },
      "C1": {
        "kind": "concentration",
        "unit": "mol/L",
        "min": 0
      },
      "V1": {
        "kind": "volume",
        "unit": "mL",
        "min": 0
      },
      "V2": {
        "kind": "volume",
        "unit": "mL",
        "min": 1e-06
      }
    },
    "tests": [
      {
        "solve": "C2",
        "input": {
          "C1": 1,
          "V1": 10,
          "V2": 100
        },
        "expect": {
          "C2": 0.1
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "chem.ideal_gas.p",
    "name_pl": "Gaz doskonały: p = n*R*T / V",
    "category": "chem",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "gases",
      "thermo"
    ],
    "forms": {
      "p": "n*R*T/V"
    },
    "variables": {
      "p": {
        "kind": "pressure",
        "unit": "Pa"
      },
      "n": {
        "kind": "amount",
        "unit": "mol",
        "min": 0
      },
      "T": {
        "kind": "temperature",
        "unit": "K",
        "min": 0.1
      },
      "V": {
        "kind": "volume",
        "unit": "m^3",
        "min": 1e-06
      },
      "R": {
        "kind": "const",
        "unit": "J/(mol*K)",
        "const": true,
        "value": 8.314462618
      }
    },
    "tests": [
      {
        "solve": "p",
        "input": {
          "n": 1,
          "T": 300,
          "V": 0.024
        },
        "expect": {
          "p": 103930.78272500001
        },
        "tolerance": 1e-06
      }
    ]
  },
  {
    "id": "chem.ph",
    "name_pl": "pH: pH = -log10([H+])",
    "category": "chem",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "acid_base"
    ],
    "forms": {
      "pH": "-log10(H)"
    },
    "variables": {
      "pH": {
        "kind": "value",
        "unit": "1"
      },
      "H": {
        "kind": "concentration",
        "unit": "mol/L",
        "min": 1e-14
      }
    },
    "tests": [
      {
        "solve": "pH",
        "input": {
          "H": 1e-07
        },
        "expect": {
          "pH": 7
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "chem.henderson_hasselbalch",
    "name_pl": "Henderson-Hasselbalch: pH = pKa + log10([A-]/[HA])",
    "category": "chem",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "acid_base",
      "buffers"
    ],
    "forms": {
      "pH": "pKa + log10(A/HA)"
    },
    "variables": {
      "pH": {
        "kind": "value",
        "unit": "1"
      },
      "pKa": {
        "kind": "value",
        "unit": "1"
      },
      "A": {
        "kind": "concentration",
        "unit": "mol/L",
        "min": 1e-12
      },
      "HA": {
        "kind": "concentration",
        "unit": "mol/L",
        "min": 1e-12
      }
    },
    "tests": [
      {
        "solve": "pH",
        "input": {
          "pKa": 4.75,
          "A": 0.1,
          "HA": 0.1
        },
        "expect": {
          "pH": 4.75
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "daily.percent.of",
    "name_pl": "Procent z liczby: y = x * p/100",
    "category": "daily",
    "tier": "daily",
    "tags": [
      "shopping",
      "percent"
    ],
    "forms": {
      "y": "x*(p/100)"
    },
    "variables": {
      "y": {
        "kind": "value",
        "unit": "1"
      },
      "x": {
        "kind": "value",
        "unit": "1"
      },
      "p": {
        "kind": "percent",
        "unit": "1",
        "min": 0,
        "max": 100
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": 200,
          "p": 15
        },
        "expect": {
          "y": 30
        },
        "tolerance": 1e-09
      }
    ],
    "kind": "calculator"
  },
  {
    "id": "daily.percent.change",
    "name_pl": "Zmiana procentowa: delta% = (new-old)/old * 100",
    "category": "daily",
    "tier": "daily",
    "tags": [
      "shopping",
      "percent"
    ],
    "forms": {
      "pct": "(new-old)/old*100"
    },
    "variables": {
      "pct": {
        "kind": "percent",
        "unit": "1"
      },
      "old": {
        "kind": "value",
        "unit": "1"
      },
      "new": {
        "kind": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "pct",
        "input": {
          "old": 100,
          "new": 110
        },
        "expect": {
          "pct": 10
        },
        "tolerance": 1e-09
      }
    ],
    "kind": "calculator"
  },
  {
    "id": "daily.discount.final_price",
    "name_pl": "Cena po rabacie: price = base * (1 - p/100)",
    "category": "daily",
    "tier": "daily",
    "tags": [
      "shopping",
      "discount"
    ],
    "forms": {
      "price": "base*(1-p/100)"
    },
    "variables": {
      "price": {
        "kind": "money",
        "unit": "PLN"
      },
      "base": {
        "kind": "money",
        "unit": "PLN",
        "min": 0
      },
      "p": {
        "kind": "percent",
        "unit": "1",
        "min": 0,
        "max": 100
      }
    },
    "tests": [
      {
        "solve": "price",
        "input": {
          "base": 100,
          "p": 20
        },
        "expect": {
          "price": 80
        },
        "tolerance": 1e-09
      }
    ],
    "kind": "calculator"
  },
  {
    "id": "daily.discount.required_percent",
    "name_pl": "Jaki rabat da cenę docelową: p = (1 - target/base)*100",
    "category": "daily",
    "tier": "daily",
    "tags": [
      "shopping",
      "discount"
    ],
    "forms": {
      "p": "(1 - target/base)*100"
    },
    "variables": {
      "p": {
        "kind": "percent",
        "unit": "1"
      },
      "base": {
        "kind": "money",
        "unit": "PLN",
        "min": 1e-06
      },
      "target": {
        "kind": "money",
        "unit": "PLN",
        "min": 0
      }
    },
    "tests": [
      {
        "solve": "p",
        "input": {
          "base": 200,
          "target": 150
        },
        "expect": {
          "p": 25
        },
        "tolerance": 1e-09
      }
    ],
    "kind": "calculator"
  },
  {
    "id": "daily.vat.net_to_gross",
    "name_pl": "VAT: brutto = netto * (1 + vat/100)",
    "category": "daily",
    "tier": "daily",
    "tags": [
      "finance",
      "tax"
    ],
    "forms": {
      "gross": "net*(1+vat/100)"
    },
    "variables": {
      "gross": {
        "kind": "money",
        "unit": "PLN"
      },
      "net": {
        "kind": "money",
        "unit": "PLN",
        "min": 0
      },
      "vat": {
        "kind": "percent",
        "unit": "1",
        "min": 0,
        "max": 100
      }
    },
    "tests": [
      {
        "solve": "gross",
        "input": {
          "net": 100,
          "vat": 23
        },
        "expect": {
          "gross": 123
        },
        "tolerance": 1e-09
      }
    ],
    "kind": "calculator"
  },
  {
    "id": "daily.vat.gross_to_net",
    "name_pl": "VAT: netto = brutto / (1 + vat/100)",
    "category": "daily",
    "tier": "daily",
    "tags": [
      "finance",
      "tax"
    ],
    "forms": {
      "net": "gross/(1+vat/100)"
    },
    "variables": {
      "net": {
        "kind": "money",
        "unit": "PLN"
      },
      "gross": {
        "kind": "money",
        "unit": "PLN",
        "min": 0
      },
      "vat": {
        "kind": "percent",
        "unit": "1",
        "min": 0,
        "max": 100
      }
    },
    "tests": [
      {
        "solve": "net",
        "input": {
          "gross": 123,
          "vat": 23
        },
        "expect": {
          "net": 100
        },
        "tolerance": 1e-09
      }
    ],
    "kind": "calculator"
  },
  {
    "id": "daily.tip.amount",
    "name_pl": "Napiwek: tip = bill * p/100",
    "category": "daily",
    "tier": "daily",
    "tags": [
      "finance",
      "daily",
      "tip"
    ],
    "forms": {
      "tip": "bill*(p/100)"
    },
    "variables": {
      "tip": {
        "kind": "money",
        "unit": "PLN"
      },
      "bill": {
        "kind": "money",
        "unit": "PLN",
        "min": 0
      },
      "p": {
        "kind": "percent",
        "unit": "1",
        "min": 0,
        "max": 100
      }
    },
    "tests": [
      {
        "solve": "tip",
        "input": {
          "bill": 200,
          "p": 10
        },
        "expect": {
          "tip": 20
        },
        "tolerance": 1e-09
      }
    ],
    "kind": "calculator"
  },
  {
    "id": "daily.split.bill_equal",
    "name_pl": "Podział rachunku po równo: per_person = total/n",
    "category": "daily",
    "tier": "daily",
    "tags": [
      "finance",
      "daily",
      "split"
    ],
    "forms": {
      "per": "total/n"
    },
    "variables": {
      "per": {
        "kind": "money",
        "unit": "PLN"
      },
      "total": {
        "kind": "money",
        "unit": "PLN",
        "min": 0
      },
      "n": {
        "kind": "count",
        "unit": "1",
        "min": 1
      }
    },
    "tests": [
      {
        "solve": "per",
        "input": {
          "total": 180,
          "n": 3
        },
        "expect": {
          "per": 60
        },
        "tolerance": 1e-09
      }
    ],
    "kind": "calculator"
  },
  {
    "id": "daily.cooking.scale_recipe",
    "name_pl": "Skalowanie przepisu: new = old * factor",
    "category": "daily",
    "tier": "daily",
    "tags": [
      "cooking",
      "home"
    ],
    "forms": {
      "new": "old*factor"
    },
    "variables": {
      "new": {
        "kind": "value",
        "unit": "1"
      },
      "old": {
        "kind": "value",
        "unit": "1",
        "min": 0
      },
      "factor": {
        "kind": "ratio",
        "unit": "1",
        "min": 0
      }
    },
    "tests": [
      {
        "solve": "new",
        "input": {
          "old": 300,
          "factor": 1.5
        },
        "expect": {
          "new": 450
        },
        "tolerance": 1e-09
      }
    ],
    "kind": "calculator"
  },
  {
    "id": "daily.energy.kwh_cost",
    "name_pl": "Koszt energii: cost = kWh * price_per_kWh",
    "category": "daily",
    "tier": "daily",
    "tags": [
      "home",
      "energy"
    ],
    "forms": {
      "cost": "kwh*price"
    },
    "variables": {
      "cost": {
        "kind": "money",
        "unit": "PLN"
      },
      "kwh": {
        "kind": "energy",
        "unit": "kWh",
        "min": 0
      },
      "price": {
        "kind": "money_per_kwh",
        "unit": "PLN/kWh",
        "min": 0
      }
    },
    "tests": [
      {
        "solve": "cost",
        "input": {
          "kwh": 10,
          "price": 1.2
        },
        "expect": {
          "cost": 12
        },
        "tolerance": 1e-09
      }
    ],
    "kind": "calculator"
  },
  {
    "id": "daily.energy.device_kwh",
    "name_pl": "Zużycie urządzenia: kWh = (W/1000) * hours",
    "category": "daily",
    "tier": "daily",
    "tags": [
      "home",
      "energy"
    ],
    "forms": {
      "kwh": "(W/1000)*h"
    },
    "variables": {
      "kwh": {
        "kind": "energy",
        "unit": "kWh"
      },
      "W": {
        "kind": "power",
        "unit": "W",
        "min": 0
      },
      "h": {
        "kind": "time_hours",
        "unit": "h",
        "min": 0
      }
    },
    "tests": [
      {
        "solve": "kwh",
        "input": {
          "W": 2000,
          "h": 1.5
        },
        "expect": {
          "kwh": 3.0
        },
        "tolerance": 1e-09
      }
    ],
    "kind": "calculator"
  },
  {
    "id": "daily.water.flow_volume",
    "name_pl": "Objętość z przepływu: V = flow_lpm * minutes",
    "category": "daily",
    "tier": "daily",
    "tags": [
      "home",
      "water"
    ],
    "forms": {
      "L": "flow*min"
    },
    "variables": {
      "L": {
        "kind": "volume",
        "unit": "L"
      },
      "flow": {
        "kind": "flow",
        "unit": "L/min",
        "min": 0
      },
      "min": {
        "kind": "time_minutes",
        "unit": "min",
        "min": 0
      }
    },
    "tests": [
      {
        "solve": "L",
        "input": {
          "flow": 8,
          "min": 10
        },
        "expect": {
          "L": 80
        },
        "tolerance": 1e-09
      }
    ],
    "kind": "calculator"
  },
  {
    "id": "daily.car.fuel_consumption_l_per_100km",
    "name_pl": "Spalanie: L/100km = (liters / km) * 100",
    "category": "daily",
    "tier": "daily",
    "tags": [
      "car",
      "travel"
    ],
    "forms": {
      "l100": "(L/km)*100"
    },
    "variables": {
      "l100": {
        "kind": "value",
        "unit": "L/100km"
      },
      "L": {
        "kind": "volume",
        "unit": "L",
        "min": 0
      },
      "km": {
        "kind": "length",
        "unit": "km",
        "min": 1e-06
      }
    },
    "tests": [
      {
        "solve": "l100",
        "input": {
          "L": 6,
          "km": 100
        },
        "expect": {
          "l100": 6
        },
        "tolerance": 1e-09
      }
    ],
    "kind": "calculator"
  },
  {
    "id": "daily.car.fuel_cost_trip",
    "name_pl": "Koszt paliwa na trasę: cost = (km * l100/100) * price_per_L",
    "category": "daily",
    "tier": "daily",
    "tags": [
      "car",
      "travel"
    ],
    "forms": {
      "cost": "(km*l100/100)*price"
    },
    "variables": {
      "cost": {
        "kind": "money",
        "unit": "PLN"
      },
      "km": {
        "kind": "length",
        "unit": "km",
        "min": 0
      },
      "l100": {
        "kind": "value",
        "unit": "L/100km",
        "min": 0
      },
      "price": {
        "kind": "money_per_l",
        "unit": "PLN/L",
        "min": 0
      }
    },
    "tests": [
      {
        "solve": "cost",
        "input": {
          "km": 200,
          "l100": 6,
          "price": 6.5
        },
        "expect": {
          "cost": 78.0
        },
        "tolerance": 1e-09
      }
    ],
    "kind": "calculator"
  },
  {
    "id": "daily.travel.time_from_distance_speed",
    "name_pl": "Czas podróży: t_h = distance_km / speed_kmh",
    "category": "daily",
    "tier": "daily",
    "tags": [
      "travel",
      "daily"
    ],
    "forms": {
      "t_h": "d/v"
    },
    "variables": {
      "t_h": {
        "kind": "time_hours",
        "unit": "h"
      },
      "d": {
        "kind": "length",
        "unit": "km",
        "min": 0
      },
      "v": {
        "kind": "speed",
        "unit": "km/h",
        "min": 1e-06
      }
    },
    "tests": [
      {
        "solve": "t_h",
        "input": {
          "d": 150,
          "v": 75
        },
        "expect": {
          "t_h": 2.0
        },
        "tolerance": 1e-09
      }
    ],
    "kind": "calculator"
  },
  {
    "id": "daily.home.paint_needed_liters",
    "name_pl": "Farba: litry = (area_m2 * coats) / coverage_m2_per_L",
    "category": "daily",
    "tier": "daily",
    "tags": [
      "home",
      "construction"
    ],
    "forms": {
      "L": "(A*coats)/cov"
    },
    "variables": {
      "L": {
        "kind": "volume",
        "unit": "L"
      },
      "A": {
        "kind": "area",
        "unit": "m^2",
        "min": 0
      },
      "coats": {
        "kind": "count",
        "unit": "1",
        "min": 1
      },
      "cov": {
        "kind": "coverage",
        "unit": "m^2/L",
        "min": 1e-06
      }
    },
    "tests": [
      {
        "solve": "L",
        "input": {
          "A": 50,
          "coats": 2,
          "cov": 10
        },
        "expect": {
          "L": 10
        },
        "tolerance": 1e-09
      }
    ],
    "kind": "calculator"
  },
  {
    "id": "daily.home.tiles_needed",
    "name_pl": "Płytki: szt = ceil(area / tile_area)",
    "category": "daily",
    "tier": "daily",
    "tags": [
      "home",
      "construction"
    ],
    "forms": {
      "n": "ceil(A/a)"
    },
    "variables": {
      "n": {
        "kind": "count",
        "unit": "1"
      },
      "A": {
        "kind": "area",
        "unit": "m^2",
        "min": 0
      },
      "a": {
        "kind": "area",
        "unit": "m^2",
        "min": 1e-06
      }
    },
    "tests": [
      {
        "solve": "n",
        "input": {
          "A": 10,
          "a": 0.25
        },
        "expect": {
          "n": 40
        },
        "tolerance": 1e-09
      }
    ],
    "kind": "calculator"
  },
  {
    "id": "daily.home.box_volume_liters",
    "name_pl": "Objętość pudełka: L = (a*b*c) * 1000 (m -> L)",
    "category": "daily",
    "tier": "daily",
    "tags": [
      "home",
      "geometry"
    ],
    "forms": {
      "L": "(a*b*c)*1000"
    },
    "variables": {
      "L": {
        "kind": "volume",
        "unit": "L"
      },
      "a": {
        "kind": "length",
        "unit": "m",
        "min": 0
      },
      "b": {
        "kind": "length",
        "unit": "m",
        "min": 0
      },
      "c": {
        "kind": "length",
        "unit": "m",
        "min": 0
      }
    },
    "tests": [
      {
        "solve": "L",
        "input": {
          "a": 0.5,
          "b": 0.4,
          "c": 0.3
        },
        "expect": {
          "L": 60.0
        },
        "tolerance": 1e-09
      }
    ],
    "kind": "calculator"
  },
  {
    "id": "daily.conv.c_to_f",
    "name_pl": "Konwersja: F = C*9/5 + 32",
    "category": "daily",
    "tier": "daily",
    "tags": [
      "convert",
      "temperature"
    ],
    "forms": {
      "F": "C*9/5 + 32"
    },
    "variables": {
      "F": {
        "kind": "temp",
        "unit": "°F"
      },
      "C": {
        "kind": "temp",
        "unit": "°C"
      }
    },
    "tests": [
      {
        "solve": "F",
        "input": {
          "C": 0
        },
        "expect": {
          "F": 32
        },
        "tolerance": 1e-09
      }
    ],
    "kind": "converter"
  },
  {
    "id": "daily.conv.f_to_c",
    "name_pl": "Konwersja: C = (F-32)*5/9",
    "category": "daily",
    "tier": "daily",
    "tags": [
      "convert",
      "temperature"
    ],
    "forms": {
      "C": "(F-32)*5/9"
    },
    "variables": {
      "C": {
        "kind": "temp",
        "unit": "°C"
      },
      "F": {
        "kind": "temp",
        "unit": "°F"
      }
    },
    "tests": [
      {
        "solve": "C",
        "input": {
          "F": 212
        },
        "expect": {
          "C": 100
        },
        "tolerance": 1e-09
      }
    ],
    "kind": "converter"
  },
  {
    "id": "daily.conv.c_to_k",
    "name_pl": "Konwersja: K = C + 273.15",
    "category": "daily",
    "tier": "daily",
    "tags": [
      "convert",
      "temperature"
    ],
    "forms": {
      "K": "C+273.15"
    },
    "variables": {
      "K": {
        "kind": "temp",
        "unit": "K"
      },
      "C": {
        "kind": "temp",
        "unit": "°C"
      }
    },
    "tests": [
      {
        "solve": "K",
        "input": {
          "C": 0
        },
        "expect": {
          "K": 273.15
        },
        "tolerance": 1e-09
      }
    ],
    "kind": "converter"
  },
  {
    "id": "daily.finance.simple_interest",
    "name_pl": "Odsetki proste: interest = principal * rate/100 * years",
    "category": "daily",
    "tier": "daily",
    "tags": [
      "finance",
      "savings"
    ],
    "forms": {
      "interest": "P*(r/100)*t"
    },
    "variables": {
      "interest": {
        "kind": "money",
        "unit": "PLN"
      },
      "P": {
        "kind": "money",
        "unit": "PLN",
        "min": 0
      },
      "r": {
        "kind": "percent",
        "unit": "1",
        "min": 0
      },
      "t": {
        "kind": "time_years",
        "unit": "y",
        "min": 0
      }
    },
    "tests": [
      {
        "solve": "interest",
        "input": {
          "P": 1000,
          "r": 5,
          "t": 2
        },
        "expect": {
          "interest": 100
        },
        "tolerance": 1e-09
      }
    ],
    "kind": "calculator"
  },
  {
    "id": "daily.finance.final_amount_simple",
    "name_pl": "Kwota końcowa (odsetki proste): A = P + P*r/100*t",
    "category": "daily",
    "tier": "daily",
    "tags": [
      "finance",
      "savings"
    ],
    "forms": {
      "A": "P + P*(r/100)*t"
    },
    "variables": {
      "A": {
        "kind": "money",
        "unit": "PLN"
      },
      "P": {
        "kind": "money",
        "unit": "PLN",
        "min": 0
      },
      "r": {
        "kind": "percent",
        "unit": "1",
        "min": 0
      },
      "t": {
        "kind": "time_years",
        "unit": "y",
        "min": 0
      }
    },
    "tests": [
      {
        "solve": "A",
        "input": {
          "P": 1000,
          "r": 5,
          "t": 2
        },
        "expect": {
          "A": 1100
        },
        "tolerance": 1e-09
      }
    ],
    "kind": "calculator"
  },
  {
    "id": "daily.finance.monthly_savings_goal",
    "name_pl": "Oszczędzanie: miesięcznie = goal / months",
    "category": "daily",
    "tier": "daily",
    "tags": [
      "finance",
      "budget"
    ],
    "forms": {
      "per": "goal/m"
    },
    "variables": {
      "per": {
        "kind": "money",
        "unit": "PLN"
      },
      "goal": {
        "kind": "money",
        "unit": "PLN",
        "min": 0
      },
      "m": {
        "kind": "count",
        "unit": "months",
        "min": 1
      }
    },
    "tests": [
      {
        "solve": "per",
        "input": {
          "goal": 1200,
          "m": 12
        },
        "expect": {
          "per": 100
        },
        "tolerance": 1e-09
      }
    ],
    "kind": "calculator"
  },
  {
    "id": "daily.health.bmi",
    "name_pl": "BMI: kg/m^2",
    "category": "daily",
    "tier": "daily",
    "tags": [
      "health",
      "daily"
    ],
    "forms": {
      "bmi": "kg/(m^2)"
    },
    "variables": {
      "bmi": {
        "kind": "value",
        "unit": "1"
      },
      "kg": {
        "kind": "mass",
        "unit": "kg",
        "min": 1e-06
      },
      "m": {
        "kind": "length",
        "unit": "m",
        "min": 1e-06
      }
    },
    "tests": [
      {
        "solve": "bmi",
        "input": {
          "kg": 80,
          "m": 1.8
        },
        "expect": {
          "bmi": 24.691358024691358
        },
        "tolerance": 1e-09
      }
    ],
    "kind": "calculator"
  },
  {
    "id": "electricity.ohms_law.v",
    "name_pl": "Prawo Ohma: V = I * R",
    "category": "electricity",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "dc",
      "circuits",
      "basics"
    ],
    "forms": {
      "V": "I*R"
    },
    "variables": {
      "V": {
        "kind": "voltage",
        "unit": "V"
      },
      "I": {
        "kind": "current",
        "unit": "A"
      },
      "R": {
        "kind": "resistance",
        "unit": "ohm",
        "min": 0
      }
    },
    "tests": [
      {
        "solve": "V",
        "input": {
          "I": 2,
          "R": 10
        },
        "expect": {
          "V": 20
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "electricity.ohms_law.i",
    "name_pl": "Prawo Ohma: I = V / R",
    "category": "electricity",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "dc",
      "circuits",
      "basics"
    ],
    "forms": {
      "I": "V/R"
    },
    "variables": {
      "I": {
        "kind": "current",
        "unit": "A"
      },
      "V": {
        "kind": "voltage",
        "unit": "V"
      },
      "R": {
        "kind": "resistance",
        "unit": "ohm",
        "min": 1e-06
      }
    },
    "tests": [
      {
        "solve": "I",
        "input": {
          "V": 12,
          "R": 6
        },
        "expect": {
          "I": 2
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "electricity.ohms_law.r",
    "name_pl": "Prawo Ohma: R = V / I",
    "category": "electricity",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "dc",
      "circuits",
      "basics"
    ],
    "forms": {
      "R": "V/I"
    },
    "variables": {
      "R": {
        "kind": "resistance",
        "unit": "ohm"
      },
      "V": {
        "kind": "voltage",
        "unit": "V"
      },
      "I": {
        "kind": "current",
        "unit": "A",
        "min": 1e-06
      }
    },
    "tests": [
      {
        "solve": "R",
        "input": {
          "V": 12,
          "I": 2
        },
        "expect": {
          "R": 6
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "electricity.power.dc",
    "name_pl": "Moc DC: P = V * I",
    "category": "electricity",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "dc",
      "power"
    ],
    "forms": {
      "P": "V*I"
    },
    "variables": {
      "P": {
        "kind": "power",
        "unit": "W"
      },
      "V": {
        "kind": "voltage",
        "unit": "V"
      },
      "I": {
        "kind": "current",
        "unit": "A"
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "V": 12,
          "I": 2
        },
        "expect": {
          "P": 24
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "electricity.power.resistive",
    "name_pl": "Moc na oporniku: P = I^2 * R",
    "category": "electricity",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "dc",
      "power"
    ],
    "forms": {
      "P": "I^2*R"
    },
    "variables": {
      "P": {
        "kind": "power",
        "unit": "W"
      },
      "I": {
        "kind": "current",
        "unit": "A"
      },
      "R": {
        "kind": "resistance",
        "unit": "ohm",
        "min": 0
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "I": 2,
          "R": 3
        },
        "expect": {
          "P": 12
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "electricity.resistors.series",
    "name_pl": "Rezystory szeregowo: R = R1 + R2",
    "category": "electricity",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "dc",
      "resistors"
    ],
    "forms": {
      "R": "R1+R2"
    },
    "variables": {
      "R": {
        "kind": "resistance",
        "unit": "ohm"
      },
      "R1": {
        "kind": "resistance",
        "unit": "ohm",
        "min": 0
      },
      "R2": {
        "kind": "resistance",
        "unit": "ohm",
        "min": 0
      }
    },
    "tests": [
      {
        "solve": "R",
        "input": {
          "R1": 100,
          "R2": 220
        },
        "expect": {
          "R": 320
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "electricity.resistors.parallel",
    "name_pl": "Rezystory równolegle: R = 1 / (1/R1 + 1/R2)",
    "category": "electricity",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "dc",
      "resistors"
    ],
    "forms": {
      "R": "1/(1/R1 + 1/R2)"
    },
    "variables": {
      "R": {
        "kind": "resistance",
        "unit": "ohm"
      },
      "R1": {
        "kind": "resistance",
        "unit": "ohm",
        "min": 1e-06
      },
      "R2": {
        "kind": "resistance",
        "unit": "ohm",
        "min": 1e-06
      }
    },
    "tests": [
      {
        "solve": "R",
        "input": {
          "R1": 100,
          "R2": 100
        },
        "expect": {
          "R": 50
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "electricity.reactance.capacitive",
    "name_pl": "Reaktancja pojemnościowa: Xc = 1 / (2*pi*f*C)",
    "category": "electricity",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "ac",
      "reactance",
      "capacitor"
    ],
    "forms": {
      "Xc": "1/(2*pi*f*C)"
    },
    "variables": {
      "Xc": {
        "kind": "reactance",
        "unit": "ohm"
      },
      "f": {
        "kind": "frequency",
        "unit": "Hz",
        "min": 1e-06
      },
      "C": {
        "kind": "capacitance",
        "unit": "F",
        "min": 1e-12
      },
      "pi": {
        "kind": "const",
        "unit": "1",
        "const": true,
        "value": 3.141592653589793
      }
    },
    "tests": [
      {
        "solve": "Xc",
        "input": {
          "f": 50,
          "C": 0.0001
        },
        "expect": {
          "Xc": 31.830988618379067
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "electricity.reactance.inductive",
    "name_pl": "Reaktancja indukcyjna: Xl = 2*pi*f*L",
    "category": "electricity",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "ac",
      "reactance",
      "inductor"
    ],
    "forms": {
      "Xl": "2*pi*f*L"
    },
    "variables": {
      "Xl": {
        "kind": "reactance",
        "unit": "ohm"
      },
      "f": {
        "kind": "frequency",
        "unit": "Hz",
        "min": 1e-06
      },
      "L": {
        "kind": "inductance",
        "unit": "H",
        "min": 1e-12
      },
      "pi": {
        "kind": "const",
        "unit": "1",
        "const": true,
        "value": 3.141592653589793
      }
    },
    "tests": [
      {
        "solve": "Xl",
        "input": {
          "f": 50,
          "L": 0.01
        },
        "expect": {
          "Xl": 3.141592653589793
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "electricity.rc.time_constant",
    "name_pl": "Stała czasowa RC: tau = R * C",
    "category": "electricity",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "filters",
      "rc"
    ],
    "forms": {
      "tau": "R*C"
    },
    "variables": {
      "tau": {
        "kind": "time",
        "unit": "s"
      },
      "R": {
        "kind": "resistance",
        "unit": "ohm",
        "min": 0
      },
      "C": {
        "kind": "capacitance",
        "unit": "F",
        "min": 0
      }
    },
    "tests": [
      {
        "solve": "tau",
        "input": {
          "R": 1000,
          "C": 0.0001
        },
        "expect": {
          "tau": 0.1
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "electricity.rc.cutoff_freq",
    "name_pl": "Filtr RC: fc = 1 / (2*pi*R*C)",
    "category": "electricity",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "filters",
      "rc"
    ],
    "forms": {
      "fc": "1/(2*pi*R*C)"
    },
    "variables": {
      "fc": {
        "kind": "frequency",
        "unit": "Hz"
      },
      "R": {
        "kind": "resistance",
        "unit": "ohm",
        "min": 1e-06
      },
      "C": {
        "kind": "capacitance",
        "unit": "F",
        "min": 1e-12
      },
      "pi": {
        "kind": "const",
        "unit": "1",
        "const": true,
        "value": 3.141592653589793
      }
    },
    "tests": [
      {
        "solve": "fc",
        "input": {
          "R": 1000,
          "C": 1e-07
        },
        "expect": {
          "fc": 1591.5494309189537
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "electricity.power.ac.single_phase",
    "name_pl": "Moc jednofazowa AC: P = V_rms * I_rms * cos(phi)",
    "category": "electricity",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "ac",
      "power",
      "single_phase"
    ],
    "forms": {
      "P": "V*I*pf"
    },
    "variables": {
      "P": {
        "kind": "power",
        "unit": "W"
      },
      "V": {
        "kind": "voltage_rms",
        "unit": "V"
      },
      "I": {
        "kind": "current_rms",
        "unit": "A"
      },
      "pf": {
        "kind": "power_factor",
        "unit": "1",
        "min": 0,
        "max": 1
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "V": 230,
          "I": 5,
          "pf": 0.9
        },
        "expect": {
          "P": 1035.0
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "electricity.power.ac.apparent",
    "name_pl": "Moc pozorna: S = V_rms * I_rms",
    "category": "electricity",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "ac",
      "power"
    ],
    "forms": {
      "S": "V*I"
    },
    "variables": {
      "S": {
        "kind": "apparent_power",
        "unit": "VA"
      },
      "V": {
        "kind": "voltage_rms",
        "unit": "V"
      },
      "I": {
        "kind": "current_rms",
        "unit": "A"
      }
    },
    "tests": [
      {
        "solve": "S",
        "input": {
          "V": 230,
          "I": 5
        },
        "expect": {
          "S": 1150.0
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "electricity.power.ac.reactive",
    "name_pl": "Moc bierna: Q = V_rms * I_rms * sin(phi) (użyj: sin(phi)=sqrt(1-pf^2))",
    "category": "electricity",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "ac",
      "power"
    ],
    "forms": {
      "Q": "V*I*sqrt(1-pf^2)"
    },
    "variables": {
      "Q": {
        "kind": "reactive_power",
        "unit": "var"
      },
      "V": {
        "kind": "voltage_rms",
        "unit": "V"
      },
      "I": {
        "kind": "current_rms",
        "unit": "A"
      },
      "pf": {
        "kind": "power_factor",
        "unit": "1",
        "min": 0,
        "max": 1
      }
    },
    "tests": [
      {
        "solve": "Q",
        "input": {
          "V": 230,
          "I": 5,
          "pf": 0.8
        },
        "expect": {
          "Q": 689.9999999999999
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "electricity.power.three_phase",
    "name_pl": "Moc trójfazowa: P = sqrt(3) * V_line * I_line * pf",
    "category": "electricity",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "ac",
      "power",
      "three_phase"
    ],
    "forms": {
      "P": "sqrt(3)*V*I*pf"
    },
    "variables": {
      "P": {
        "kind": "power",
        "unit": "W"
      },
      "V": {
        "kind": "voltage_line",
        "unit": "V"
      },
      "I": {
        "kind": "current_line",
        "unit": "A"
      },
      "pf": {
        "kind": "power_factor",
        "unit": "1",
        "min": 0,
        "max": 1
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "V": 400,
          "I": 10,
          "pf": 0.9
        },
        "expect": {
          "P": 6235.382907247958
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "electricity.divider.vout",
    "name_pl": "Dzielnik napięcia: Vout = Vin * R2/(R1+R2)",
    "category": "electricity",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "dc",
      "divider"
    ],
    "forms": {
      "Vout": "Vin*R2/(R1+R2)"
    },
    "variables": {
      "Vout": {
        "kind": "voltage",
        "unit": "V"
      },
      "Vin": {
        "kind": "voltage",
        "unit": "V"
      },
      "R1": {
        "kind": "resistance",
        "unit": "ohm",
        "min": 0
      },
      "R2": {
        "kind": "resistance",
        "unit": "ohm",
        "min": 0
      }
    },
    "tests": [
      {
        "solve": "Vout",
        "input": {
          "Vin": 10,
          "R1": 1000,
          "R2": 1000
        },
        "expect": {
          "Vout": 5
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "electricity.led.series_resistor",
    "name_pl": "Rezystor do LED: R = (Vs - Vf) / I",
    "category": "electricity",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "dc",
      "led",
      "practical"
    ],
    "forms": {
      "R": "(Vs-Vf)/I"
    },
    "variables": {
      "R": {
        "kind": "resistance",
        "unit": "ohm"
      },
      "Vs": {
        "kind": "voltage",
        "unit": "V"
      },
      "Vf": {
        "kind": "voltage",
        "unit": "V"
      },
      "I": {
        "kind": "current",
        "unit": "A",
        "min": 1e-06
      }
    },
    "tests": [
      {
        "solve": "R",
        "input": {
          "Vs": 5,
          "Vf": 2,
          "I": 0.02
        },
        "expect": {
          "R": 150
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "electronics.ohm_law",
    "name_pl": "Prawo Ohma",
    "category": "electronics",
    "tags": [
      "dc"
    ],
    "forms": {
      "V": "I*R",
      "I": "V/R",
      "R": "V/I"
    },
    "variables": {
      "V": {
        "quantity": "voltage",
        "unit": "V"
      },
      "I": {
        "quantity": "current",
        "unit": "A"
      },
      "R": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "V",
        "input": {
          "I": 2,
          "R": 5
        },
        "expect": {
          "V": 10
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.power_dc",
    "name_pl": "Moc (DC): P = V I",
    "category": "electronics",
    "tags": [
      "dc",
      "power"
    ],
    "forms": {
      "P": "V*I",
      "V": "P/I",
      "I": "P/V"
    },
    "variables": {
      "P": {
        "quantity": "power",
        "unit": "W"
      },
      "V": {
        "quantity": "voltage",
        "unit": "V"
      },
      "I": {
        "quantity": "current",
        "unit": "A"
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "V": 12,
          "I": 2
        },
        "expect": {
          "P": 24
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.resistors.series",
    "name_pl": "Rezystory szeregowo: R = R1 + R2",
    "category": "electronics",
    "tags": [
      "resistors"
    ],
    "forms": {
      "R": "R1+R2"
    },
    "variables": {
      "R": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      },
      "R1": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      },
      "R2": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "R",
        "input": {
          "R1": 100,
          "R2": 220
        },
        "expect": {
          "R": 320
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.resistors.parallel",
    "name_pl": "Rezystory równolegle: 1/R = 1/R1 + 1/R2",
    "category": "electronics",
    "tags": [
      "resistors"
    ],
    "forms": {
      "R": "1/(1/R1 + 1/R2)"
    },
    "variables": {
      "R": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      },
      "R1": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      },
      "R2": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "R",
        "input": {
          "R1": 100,
          "R2": 100
        },
        "expect": {
          "R": 50
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.voltage_divider",
    "name_pl": "Dzielnik napięcia: Vout = Vin * R2/(R1+R2)",
    "category": "electronics",
    "tags": [
      "resistors",
      "dc"
    ],
    "forms": {
      "Vout": "Vin*R2/(R1+R2)"
    },
    "variables": {
      "Vout": {
        "quantity": "voltage",
        "unit": "V"
      },
      "Vin": {
        "quantity": "voltage",
        "unit": "V"
      },
      "R1": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      },
      "R2": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "Vout",
        "input": {
          "Vin": 10,
          "R1": 100,
          "R2": 100
        },
        "expect": {
          "Vout": 5
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.capacitors.parallel",
    "name_pl": "Kondensatory równolegle: C = C1 + C2",
    "category": "electronics",
    "tags": [
      "capacitors"
    ],
    "forms": {
      "C": "C1+C2"
    },
    "variables": {
      "C": {
        "quantity": "capacitance",
        "unit": "F",
        "min": 0.0
      },
      "C1": {
        "quantity": "capacitance",
        "unit": "F",
        "min": 0.0
      },
      "C2": {
        "quantity": "capacitance",
        "unit": "F",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "C",
        "input": {
          "C1": 1e-06,
          "C2": 2e-06
        },
        "expect": {
          "C": 3e-06
        },
        "tolerance": 1e-18
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.capacitors.series",
    "name_pl": "Kondensatory szeregowo: 1/C = 1/C1 + 1/C2",
    "category": "electronics",
    "tags": [
      "capacitors"
    ],
    "forms": {
      "C": "1/(1/C1 + 1/C2)"
    },
    "variables": {
      "C": {
        "quantity": "capacitance",
        "unit": "F",
        "min": 0.0
      },
      "C1": {
        "quantity": "capacitance",
        "unit": "F",
        "min": 0.0
      },
      "C2": {
        "quantity": "capacitance",
        "unit": "F",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "C",
        "input": {
          "C1": 1e-06,
          "C2": 1e-06
        },
        "expect": {
          "C": 5e-07
        },
        "tolerance": 1e-18
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.rc_time_constant",
    "name_pl": "Stała czasowa RC: tau = R C",
    "category": "electronics",
    "tags": [
      "rc"
    ],
    "forms": {
      "tau": "R*C",
      "R": "tau/C",
      "C": "tau/R"
    },
    "variables": {
      "tau": {
        "quantity": "time",
        "unit": "s",
        "min": 0.0
      },
      "R": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      },
      "C": {
        "quantity": "capacitance",
        "unit": "F",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "tau",
        "input": {
          "R": 1000,
          "C": 1e-06
        },
        "expect": {
          "tau": 0.001
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.rc_cutoff",
    "name_pl": "Częstotliwość graniczna RC: f_c = 1/(2 pi R C)",
    "category": "electronics",
    "tags": [
      "filters",
      "rc"
    ],
    "forms": {
      "fc": "1/(2*pi*R*C)"
    },
    "variables": {
      "fc": {
        "quantity": "frequency",
        "unit": "Hz",
        "min": 0.0
      },
      "pi": {
        "quantity": "constant",
        "unit": "1",
        "const": true,
        "value": 3.141592653589793
      },
      "R": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      },
      "C": {
        "quantity": "capacitance",
        "unit": "F",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "fc",
        "input": {
          "pi": 3.141592653589793,
          "R": 1000,
          "C": 1e-06
        },
        "expect": {
          "fc": 159.15494309189535
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.reactive_capacitive",
    "name_pl": "Reaktancja pojemnościowa: Xc = 1/(2 pi f C)",
    "category": "electronics",
    "tags": [
      "ac",
      "capacitors"
    ],
    "forms": {
      "Xc": "1/(2*pi*f*C)"
    },
    "variables": {
      "Xc": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      },
      "pi": {
        "quantity": "constant",
        "unit": "1",
        "const": true,
        "value": 3.141592653589793
      },
      "f": {
        "quantity": "frequency",
        "unit": "Hz",
        "min": 0.0
      },
      "C": {
        "quantity": "capacitance",
        "unit": "F",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "Xc",
        "input": {
          "pi": 3.141592653589793,
          "f": 50,
          "C": 1e-06
        },
        "expect": {
          "Xc": 3183.098861837907
        },
        "tolerance": 1e-09
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.reactive_inductive",
    "name_pl": "Reaktancja indukcyjna: Xl = 2 pi f L",
    "category": "electronics",
    "tags": [
      "ac",
      "inductors"
    ],
    "forms": {
      "Xl": "2*pi*f*L"
    },
    "variables": {
      "Xl": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      },
      "pi": {
        "quantity": "constant",
        "unit": "1",
        "const": true,
        "value": 3.141592653589793
      },
      "f": {
        "quantity": "frequency",
        "unit": "Hz",
        "min": 0.0
      },
      "L": {
        "quantity": "inductance",
        "unit": "H",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "Xl",
        "input": {
          "pi": 3.141592653589793,
          "f": 50,
          "L": 0.01
        },
        "expect": {
          "Xl": 3.141592653589793
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.impedance_rlc_magnitude",
    "name_pl": "Impedancja (moduł): Z = sqrt(R^2 + (Xl - Xc)^2)",
    "category": "electronics",
    "tags": [
      "ac",
      "impedance"
    ],
    "forms": {
      "Z": "sqrt(R^2 + (Xl - Xc)^2)"
    },
    "variables": {
      "Z": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      },
      "R": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      },
      "Xl": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      },
      "Xc": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "Z",
        "input": {
          "R": 3,
          "Xl": 4,
          "Xc": 0
        },
        "expect": {
          "Z": 5
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.lc_resonant_frequency",
    "name_pl": "Rezonans LC: f0 = 1/(2 pi sqrt(L C))",
    "category": "electronics",
    "tags": [
      "ac",
      "resonance"
    ],
    "forms": {
      "f0": "1/(2*pi*sqrt(L*C))"
    },
    "variables": {
      "f0": {
        "quantity": "frequency",
        "unit": "Hz",
        "min": 0.0
      },
      "pi": {
        "quantity": "constant",
        "unit": "1",
        "const": true,
        "value": 3.141592653589793
      },
      "L": {
        "quantity": "inductance",
        "unit": "H",
        "min": 0.0
      },
      "C": {
        "quantity": "capacitance",
        "unit": "F",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "f0",
        "input": {
          "pi": 3.141592653589793,
          "L": 0.01,
          "C": 1e-06
        },
        "expect": {
          "f0": 1591.5494309189535
        },
        "tolerance": 1e-09
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.rms_sine",
    "name_pl": "Wartość skuteczna sinusoidy: Vrms = Vp/sqrt(2)",
    "category": "electronics",
    "tags": [
      "ac"
    ],
    "forms": {
      "Vrms": "Vp/sqrt(2)",
      "Vp": "Vrms*sqrt(2)"
    },
    "variables": {
      "Vrms": {
        "quantity": "voltage",
        "unit": "V",
        "min": 0.0
      },
      "Vp": {
        "quantity": "voltage",
        "unit": "V",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "Vrms",
        "input": {
          "Vp": 10
        },
        "expect": {
          "Vrms": 7.071067811865475
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.db_voltage_gain",
    "name_pl": "Wzmocnienie napięciowe w dB: dB = 20 log10(Vout/Vin)",
    "category": "electronics",
    "tags": [
      "ac",
      "db"
    ],
    "forms": {
      "dB": "20*log10(Vout/Vin)"
    },
    "variables": {
      "dB": {
        "quantity": "value",
        "unit": "1"
      },
      "Vout": {
        "quantity": "voltage",
        "unit": "V",
        "min": 0.0
      },
      "Vin": {
        "quantity": "voltage",
        "unit": "V",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "dB",
        "input": {
          "Vout": 10,
          "Vin": 1
        },
        "expect": {
          "dB": 20
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.led_resistor",
    "name_pl": "Rezystor do diody LED: R = (Vs - Vf)/I",
    "category": "electronics",
    "tags": [
      "dc",
      "led"
    ],
    "forms": {
      "R": "(Vs - Vf)/I"
    },
    "variables": {
      "R": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      },
      "Vs": {
        "quantity": "voltage",
        "unit": "V"
      },
      "Vf": {
        "quantity": "voltage",
        "unit": "V"
      },
      "I": {
        "quantity": "current",
        "unit": "A",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "R",
        "input": {
          "Vs": 5,
          "Vf": 2,
          "I": 0.02
        },
        "expect": {
          "R": 150
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.battery_runtime_hours",
    "name_pl": "Czas pracy baterii (h): t = Ah / A",
    "category": "electronics",
    "tags": [
      "dc",
      "battery"
    ],
    "forms": {
      "t": "Ah/A"
    },
    "variables": {
      "t": {
        "quantity": "time",
        "unit": "h",
        "min": 0.0
      },
      "Ah": {
        "quantity": "capacity",
        "unit": "1",
        "min": 0.0
      },
      "A": {
        "quantity": "current",
        "unit": "A",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "t",
        "input": {
          "Ah": 2,
          "A": 0.5
        },
        "expect": {
          "t": 4
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.resistors.series3",
    "name_pl": "Rezystory szeregowo (3): R = R1+R2+R3",
    "category": "electronics",
    "tags": [
      "resistors"
    ],
    "forms": {
      "R": "R1+R2+R3"
    },
    "variables": {
      "R": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      },
      "R1": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      },
      "R2": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      },
      "R3": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "R",
        "input": {
          "R1": 10,
          "R2": 20,
          "R3": 30
        },
        "expect": {
          "R": 60
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.resistors.parallel3",
    "name_pl": "Rezystory równolegle (3): 1/R = 1/R1+1/R2+1/R3",
    "category": "electronics",
    "tags": [
      "resistors"
    ],
    "forms": {
      "R": "1/(1/R1 + 1/R2 + 1/R3)"
    },
    "variables": {
      "R": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      },
      "R1": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      },
      "R2": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      },
      "R3": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "R",
        "input": {
          "R1": 100,
          "R2": 100,
          "R3": 100
        },
        "expect": {
          "R": 33.333333333333336
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.power_resistor_from_v_r_r1",
    "name_pl": "Moc na rezystorze (P = V^2/R), przykład R=1 Ohm",
    "category": "electronics",
    "tags": [
      "dc",
      "power"
    ],
    "forms": {
      "P": "V^2/R"
    },
    "variables": {
      "P": {
        "quantity": "power",
        "unit": "W"
      },
      "V": {
        "quantity": "voltage",
        "unit": "V"
      },
      "R": {
        "quantity": "resistance",
        "unit": "Ohm",
        "const": true,
        "value": 1.0
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "V": 2,
          "R": 1.0
        },
        "expect": {
          "P": 4.0
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.power_resistor_from_v_r_r2",
    "name_pl": "Moc na rezystorze (P = V^2/R), przykład R=2 Ohm",
    "category": "electronics",
    "tags": [
      "dc",
      "power"
    ],
    "forms": {
      "P": "V^2/R"
    },
    "variables": {
      "P": {
        "quantity": "power",
        "unit": "W"
      },
      "V": {
        "quantity": "voltage",
        "unit": "V"
      },
      "R": {
        "quantity": "resistance",
        "unit": "Ohm",
        "const": true,
        "value": 2.0
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "V": 2,
          "R": 2.0
        },
        "expect": {
          "P": 2.0
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.power_resistor_from_v_r_r3",
    "name_pl": "Moc na rezystorze (P = V^2/R), przykład R=3 Ohm",
    "category": "electronics",
    "tags": [
      "dc",
      "power"
    ],
    "forms": {
      "P": "V^2/R"
    },
    "variables": {
      "P": {
        "quantity": "power",
        "unit": "W"
      },
      "V": {
        "quantity": "voltage",
        "unit": "V"
      },
      "R": {
        "quantity": "resistance",
        "unit": "Ohm",
        "const": true,
        "value": 3.0
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "V": 2,
          "R": 3.0
        },
        "expect": {
          "P": 1.3333333333333333
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.power_resistor_from_v_r_r4",
    "name_pl": "Moc na rezystorze (P = V^2/R), przykład R=4 Ohm",
    "category": "electronics",
    "tags": [
      "dc",
      "power"
    ],
    "forms": {
      "P": "V^2/R"
    },
    "variables": {
      "P": {
        "quantity": "power",
        "unit": "W"
      },
      "V": {
        "quantity": "voltage",
        "unit": "V"
      },
      "R": {
        "quantity": "resistance",
        "unit": "Ohm",
        "const": true,
        "value": 4.0
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "V": 2,
          "R": 4.0
        },
        "expect": {
          "P": 1.0
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.power_resistor_from_v_r_r5",
    "name_pl": "Moc na rezystorze (P = V^2/R), przykład R=5 Ohm",
    "category": "electronics",
    "tags": [
      "dc",
      "power"
    ],
    "forms": {
      "P": "V^2/R"
    },
    "variables": {
      "P": {
        "quantity": "power",
        "unit": "W"
      },
      "V": {
        "quantity": "voltage",
        "unit": "V"
      },
      "R": {
        "quantity": "resistance",
        "unit": "Ohm",
        "const": true,
        "value": 5.0
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "V": 2,
          "R": 5.0
        },
        "expect": {
          "P": 0.8
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.power_resistor_from_v_r_r6",
    "name_pl": "Moc na rezystorze (P = V^2/R), przykład R=6 Ohm",
    "category": "electronics",
    "tags": [
      "dc",
      "power"
    ],
    "forms": {
      "P": "V^2/R"
    },
    "variables": {
      "P": {
        "quantity": "power",
        "unit": "W"
      },
      "V": {
        "quantity": "voltage",
        "unit": "V"
      },
      "R": {
        "quantity": "resistance",
        "unit": "Ohm",
        "const": true,
        "value": 6.0
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "V": 2,
          "R": 6.0
        },
        "expect": {
          "P": 0.6666666666666666
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.power_resistor_from_v_r_r8",
    "name_pl": "Moc na rezystorze (P = V^2/R), przykład R=8 Ohm",
    "category": "electronics",
    "tags": [
      "dc",
      "power"
    ],
    "forms": {
      "P": "V^2/R"
    },
    "variables": {
      "P": {
        "quantity": "power",
        "unit": "W"
      },
      "V": {
        "quantity": "voltage",
        "unit": "V"
      },
      "R": {
        "quantity": "resistance",
        "unit": "Ohm",
        "const": true,
        "value": 8.0
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "V": 2,
          "R": 8.0
        },
        "expect": {
          "P": 0.5
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.power_resistor_from_v_r_r10",
    "name_pl": "Moc na rezystorze (P = V^2/R), przykład R=10 Ohm",
    "category": "electronics",
    "tags": [
      "dc",
      "power"
    ],
    "forms": {
      "P": "V^2/R"
    },
    "variables": {
      "P": {
        "quantity": "power",
        "unit": "W"
      },
      "V": {
        "quantity": "voltage",
        "unit": "V"
      },
      "R": {
        "quantity": "resistance",
        "unit": "Ohm",
        "const": true,
        "value": 10.0
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "V": 2,
          "R": 10.0
        },
        "expect": {
          "P": 0.4
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.power_from_i_r",
    "name_pl": "Moc: P = I^2 R",
    "category": "electronics",
    "tags": [
      "dc",
      "power"
    ],
    "forms": {
      "P": "I^2*R"
    },
    "variables": {
      "P": {
        "quantity": "power",
        "unit": "W"
      },
      "I": {
        "quantity": "current",
        "unit": "A"
      },
      "R": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "I": 2,
          "R": 5
        },
        "expect": {
          "P": 20
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.capacitor_charge",
    "name_pl": "Ładunek kondensatora: Q = C V",
    "category": "electronics",
    "tags": [
      "capacitors"
    ],
    "forms": {
      "Q": "C*V"
    },
    "variables": {
      "Q": {
        "quantity": "charge",
        "unit": "Coul"
      },
      "C": {
        "quantity": "capacitance",
        "unit": "F",
        "min": 0.0
      },
      "V": {
        "quantity": "voltage",
        "unit": "V"
      }
    },
    "tests": [
      {
        "solve": "Q",
        "input": {
          "C": 1e-06,
          "V": 5
        },
        "expect": {
          "Q": 5e-06
        },
        "tolerance": 1e-18
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.rc_charge_voltage",
    "name_pl": "Ładowanie RC: Vc(t) = Vs (1 - exp(-t/RC))",
    "category": "electronics",
    "tags": [
      "rc",
      "transient"
    ],
    "forms": {
      "Vc": "Vs*(1-exp(-t/(R*C)))"
    },
    "variables": {
      "Vc": {
        "quantity": "voltage",
        "unit": "V"
      },
      "Vs": {
        "quantity": "voltage",
        "unit": "V"
      },
      "t": {
        "quantity": "time",
        "unit": "s",
        "min": 0.0
      },
      "R": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      },
      "C": {
        "quantity": "capacitance",
        "unit": "F",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "Vc",
        "input": {
          "Vs": 5,
          "t": 0,
          "R": 1000,
          "C": 1e-06
        },
        "expect": {
          "Vc": 0
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.rc_discharge_voltage",
    "name_pl": "Rozładowanie RC: Vc(t) = V0 exp(-t/RC)",
    "category": "electronics",
    "tags": [
      "rc",
      "transient"
    ],
    "forms": {
      "Vc": "V0*exp(-t/(R*C))"
    },
    "variables": {
      "Vc": {
        "quantity": "voltage",
        "unit": "V"
      },
      "V0": {
        "quantity": "voltage",
        "unit": "V"
      },
      "t": {
        "quantity": "time",
        "unit": "s",
        "min": 0.0
      },
      "R": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      },
      "C": {
        "quantity": "capacitance",
        "unit": "F",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "Vc",
        "input": {
          "V0": 5,
          "t": 0,
          "R": 1000,
          "C": 1e-06
        },
        "expect": {
          "Vc": 5
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.inductor_energy",
    "name_pl": "Energia w cewce: E = 1/2 L I^2",
    "category": "electronics",
    "tags": [
      "inductors",
      "energy"
    ],
    "forms": {
      "E": "0.5*L*I^2"
    },
    "variables": {
      "E": {
        "quantity": "energy",
        "unit": "J"
      },
      "L": {
        "quantity": "inductance",
        "unit": "H",
        "min": 0.0
      },
      "I": {
        "quantity": "current",
        "unit": "A"
      }
    },
    "tests": [
      {
        "solve": "E",
        "input": {
          "L": 0.01,
          "I": 2
        },
        "expect": {
          "E": 0.02
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.transformer_ratio",
    "name_pl": "Transformator: Vs/Vp = Ns/Np",
    "category": "electronics",
    "tags": [
      "ac",
      "transformer"
    ],
    "forms": {
      "Vs": "Vp*Ns/Np"
    },
    "variables": {
      "Vs": {
        "quantity": "voltage",
        "unit": "V"
      },
      "Vp": {
        "quantity": "voltage",
        "unit": "V"
      },
      "Ns": {
        "quantity": "turns",
        "unit": "1",
        "min": 0.0
      },
      "Np": {
        "quantity": "turns",
        "unit": "1",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "Vs",
        "input": {
          "Vp": 230,
          "Ns": 10,
          "Np": 100
        },
        "expect": {
          "Vs": 23
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.opamp_non_inverting_gain",
    "name_pl": "Wzmocnienie wzmacniacza nieodwracającego: Av = 1 + R2/R1",
    "category": "electronics",
    "tags": [
      "opamp"
    ],
    "forms": {
      "Av": "1 + R2/R1"
    },
    "variables": {
      "Av": {
        "quantity": "gain",
        "unit": "1"
      },
      "R1": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      },
      "R2": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "Av",
        "input": {
          "R1": 1000,
          "R2": 1000
        },
        "expect": {
          "Av": 2
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.opamp_inverting_gain",
    "name_pl": "Wzmocnienie wzmacniacza odwracającego: Av = -R2/R1",
    "category": "electronics",
    "tags": [
      "opamp"
    ],
    "forms": {
      "Av": "-R2/R1"
    },
    "variables": {
      "Av": {
        "quantity": "gain",
        "unit": "1"
      },
      "R1": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      },
      "R2": {
        "quantity": "resistance",
        "unit": "Ohm",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "Av",
        "input": {
          "R1": 1000,
          "R2": 2000
        },
        "expect": {
          "Av": -2
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.pwm_average_voltage",
    "name_pl": "PWM: napięcie średnie Vavg = Vp * duty",
    "category": "electronics",
    "tags": [
      "pwm"
    ],
    "forms": {
      "Vavg": "Vp*duty"
    },
    "variables": {
      "Vavg": {
        "quantity": "voltage",
        "unit": "V"
      },
      "Vp": {
        "quantity": "voltage",
        "unit": "V"
      },
      "duty": {
        "quantity": "ratio",
        "unit": "1",
        "min": 0.0,
        "max": 1.0
      }
    },
    "tests": [
      {
        "solve": "Vavg",
        "input": {
          "Vp": 10,
          "duty": 0.5
        },
        "expect": {
          "Vavg": 5
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.ripple_voltage_capacitor",
    "name_pl": "Tętnienia na kondensatorze (przybliżenie): Vr = I/(f*C)",
    "category": "electronics",
    "tags": [
      "power",
      "rectifier"
    ],
    "forms": {
      "Vr": "I/(f*C)"
    },
    "variables": {
      "Vr": {
        "quantity": "voltage",
        "unit": "V"
      },
      "I": {
        "quantity": "current",
        "unit": "A"
      },
      "f": {
        "quantity": "frequency",
        "unit": "Hz",
        "min": 0.0
      },
      "C": {
        "quantity": "capacitance",
        "unit": "F",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "Vr",
        "input": {
          "I": 1,
          "f": 100,
          "C": 0.001
        },
        "expect": {
          "Vr": 10
        },
        "tolerance": 1e-09
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.adc_lsb",
    "name_pl": "ADC: krok napięcia (LSB) = Vref / 2^n",
    "category": "electronics",
    "tags": [
      "adc"
    ],
    "forms": {
      "Vlsb": "Vref/(2^n)"
    },
    "variables": {
      "Vlsb": {
        "quantity": "voltage",
        "unit": "V"
      },
      "Vref": {
        "quantity": "voltage",
        "unit": "V"
      },
      "n": {
        "quantity": "bits",
        "unit": "1",
        "min": 1.0
      }
    },
    "tests": [
      {
        "solve": "Vlsb",
        "input": {
          "Vref": 3.3,
          "n": 10
        },
        "expect": {
          "Vlsb": 0.00322265625
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.rc_time_to_1tau",
    "name_pl": "RC: czas 1*tau",
    "category": "electronics",
    "tags": [
      "rc"
    ],
    "forms": {
      "t": "1*tau"
    },
    "variables": {
      "t": {
        "quantity": "time",
        "unit": "s",
        "min": 0.0
      },
      "tau": {
        "quantity": "time",
        "unit": "s",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "t",
        "input": {
          "tau": 0.1
        },
        "expect": {
          "t": 0.1
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.rc_time_to_2tau",
    "name_pl": "RC: czas 2*tau",
    "category": "electronics",
    "tags": [
      "rc"
    ],
    "forms": {
      "t": "2*tau"
    },
    "variables": {
      "t": {
        "quantity": "time",
        "unit": "s",
        "min": 0.0
      },
      "tau": {
        "quantity": "time",
        "unit": "s",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "t",
        "input": {
          "tau": 0.1
        },
        "expect": {
          "t": 0.2
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.rc_time_to_3tau",
    "name_pl": "RC: czas 3*tau",
    "category": "electronics",
    "tags": [
      "rc"
    ],
    "forms": {
      "t": "3*tau"
    },
    "variables": {
      "t": {
        "quantity": "time",
        "unit": "s",
        "min": 0.0
      },
      "tau": {
        "quantity": "time",
        "unit": "s",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "t",
        "input": {
          "tau": 0.1
        },
        "expect": {
          "t": 0.30000000000000004
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.rc_time_to_5tau",
    "name_pl": "RC: czas 5*tau",
    "category": "electronics",
    "tags": [
      "rc"
    ],
    "forms": {
      "t": "5*tau"
    },
    "variables": {
      "t": {
        "quantity": "time",
        "unit": "s",
        "min": 0.0
      },
      "tau": {
        "quantity": "time",
        "unit": "s",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "t",
        "input": {
          "tau": 0.1
        },
        "expect": {
          "t": 0.5
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "electronics.rc_time_to_10tau",
    "name_pl": "RC: czas 10*tau",
    "category": "electronics",
    "tags": [
      "rc"
    ],
    "forms": {
      "t": "10*tau"
    },
    "variables": {
      "t": {
        "quantity": "time",
        "unit": "s",
        "min": 0.0
      },
      "tau": {
        "quantity": "time",
        "unit": "s",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "t",
        "input": {
          "tau": 0.1
        },
        "expect": {
          "t": 1.0
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "finance.interest.simple_fv",
    "name_pl": "Odsetki proste: FV = PV (1 + r t)",
    "category": "finance",
    "tags": [
      "interest"
    ],
    "forms": {
      "FV": "PV*(1 + r*t)",
      "PV": "FV/(1+r*t)"
    },
    "variables": {
      "FV": {
        "quantity": "money",
        "unit": "PLN"
      },
      "PV": {
        "quantity": "money",
        "unit": "PLN"
      },
      "r": {
        "quantity": "rate",
        "unit": "1"
      },
      "t": {
        "quantity": "time_years",
        "unit": "1",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "FV",
        "input": {
          "PV": 1000,
          "r": 0.1,
          "t": 2
        },
        "expect": {
          "FV": 1200
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "finance.interest.compound_fv",
    "name_pl": "Odsetki składane: FV = PV (1+r)^n",
    "category": "finance",
    "tags": [
      "interest"
    ],
    "forms": {
      "FV": "PV*(1+r)^n",
      "PV": "FV/((1+r)^n)",
      "r": "(FV/PV)^(1/n)-1"
    },
    "variables": {
      "FV": {
        "quantity": "money",
        "unit": "PLN"
      },
      "PV": {
        "quantity": "money",
        "unit": "PLN"
      },
      "r": {
        "quantity": "rate",
        "unit": "1"
      },
      "n": {
        "quantity": "periods",
        "unit": "1",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "FV",
        "input": {
          "PV": 1000,
          "r": 0.1,
          "n": 2
        },
        "expect": {
          "FV": 1210
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "finance.interest.effective_rate",
    "name_pl": "Efektywna stopa roczna: (1+r/m)^m - 1",
    "category": "finance",
    "tags": [
      "interest"
    ],
    "forms": {
      "re": "(1+r/m)^m - 1"
    },
    "variables": {
      "re": {
        "quantity": "rate",
        "unit": "1"
      },
      "r": {
        "quantity": "rate",
        "unit": "1"
      },
      "m": {
        "quantity": "compounds_per_year",
        "unit": "1",
        "min": 1.0
      }
    },
    "tests": [
      {
        "solve": "re",
        "input": {
          "r": 0.12,
          "m": 12
        },
        "expect": {
          "re": 0.12682503013196977
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "finance.annuity.payment",
    "name_pl": "Rata (annuitet): PMT = PV * r / (1 - (1+r)^(-n))",
    "category": "finance",
    "tags": [
      "loan",
      "annuity"
    ],
    "forms": {
      "PMT": "PV*r/(1-(1+r)^(-n))"
    },
    "variables": {
      "PMT": {
        "quantity": "money",
        "unit": "PLN"
      },
      "PV": {
        "quantity": "money",
        "unit": "PLN"
      },
      "r": {
        "quantity": "rate",
        "unit": "1"
      },
      "n": {
        "quantity": "periods",
        "unit": "1",
        "min": 1.0
      }
    },
    "tests": [
      {
        "solve": "PMT",
        "input": {
          "PV": 100000,
          "r": 0.01,
          "n": 12
        },
        "expect": {
          "PMT": 8884.87886783416
        },
        "tolerance": 1e-09
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "finance.annuity.future_value",
    "name_pl": "Przyszła wartość renty: FV = PMT * ((1+r)^n - 1)/r",
    "category": "finance",
    "tags": [
      "annuity"
    ],
    "forms": {
      "FV": "PMT*((1+r)^n - 1)/r"
    },
    "variables": {
      "FV": {
        "quantity": "money",
        "unit": "PLN"
      },
      "PMT": {
        "quantity": "money",
        "unit": "PLN"
      },
      "r": {
        "quantity": "rate",
        "unit": "1"
      },
      "n": {
        "quantity": "periods",
        "unit": "1",
        "min": 1.0
      }
    },
    "tests": [
      {
        "solve": "FV",
        "input": {
          "PMT": 100,
          "r": 0.01,
          "n": 12
        },
        "expect": {
          "FV": 1268.2503013196979
        },
        "tolerance": 1e-09
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "finance.npv.3_cashflows",
    "name_pl": "NPV (3 przepływy): NPV = -C0 + C1/(1+r) + C2/(1+r)^2",
    "category": "finance",
    "tags": [
      "npv"
    ],
    "forms": {
      "NPV": "-C0 + C1/(1+r) + C2/((1+r)^2)"
    },
    "variables": {
      "NPV": {
        "quantity": "money",
        "unit": "PLN"
      },
      "C0": {
        "quantity": "money",
        "unit": "PLN"
      },
      "C1": {
        "quantity": "money",
        "unit": "PLN"
      },
      "C2": {
        "quantity": "money",
        "unit": "PLN"
      },
      "r": {
        "quantity": "rate",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "NPV",
        "input": {
          "C0": 1000,
          "C1": 600,
          "C2": 600,
          "r": 0.1
        },
        "expect": {
          "NPV": 41.32231404958662
        },
        "tolerance": 1e-09
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "finance.cagr",
    "name_pl": "CAGR: (FV/PV)^(1/n) - 1",
    "category": "finance",
    "tags": [
      "returns"
    ],
    "forms": {
      "cagr": "(FV/PV)^(1/n) - 1"
    },
    "variables": {
      "cagr": {
        "quantity": "rate",
        "unit": "1"
      },
      "FV": {
        "quantity": "money",
        "unit": "PLN"
      },
      "PV": {
        "quantity": "money",
        "unit": "PLN"
      },
      "n": {
        "quantity": "years",
        "unit": "1",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "cagr",
        "input": {
          "PV": 100,
          "FV": 121,
          "n": 2
        },
        "expect": {
          "cagr": 0.10000000000000009
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "finance.roi",
    "name_pl": "ROI: (gain - cost)/cost",
    "category": "finance",
    "tags": [
      "returns"
    ],
    "forms": {
      "roi": "(gain-cost)/cost"
    },
    "variables": {
      "roi": {
        "quantity": "rate",
        "unit": "1"
      },
      "gain": {
        "quantity": "money",
        "unit": "PLN"
      },
      "cost": {
        "quantity": "money",
        "unit": "PLN"
      }
    },
    "tests": [
      {
        "solve": "roi",
        "input": {
          "gain": 1200,
          "cost": 1000
        },
        "expect": {
          "roi": 0.2
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "finance.margin.gross",
    "name_pl": "Marża brutto: (price - cost)/price",
    "category": "finance",
    "tags": [
      "business"
    ],
    "forms": {
      "m": "(price-cost)/price"
    },
    "variables": {
      "m": {
        "quantity": "rate",
        "unit": "1"
      },
      "price": {
        "quantity": "money",
        "unit": "PLN"
      },
      "cost": {
        "quantity": "money",
        "unit": "PLN"
      }
    },
    "tests": [
      {
        "solve": "m",
        "input": {
          "price": 100,
          "cost": 60
        },
        "expect": {
          "m": 0.4
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "finance.break_even_units",
    "name_pl": "Próg rentowności (szt.): units = fixed / (price - variable)",
    "category": "finance",
    "tags": [
      "business"
    ],
    "forms": {
      "units": "fixed/(price-variable)"
    },
    "variables": {
      "units": {
        "quantity": "count",
        "unit": "1",
        "min": 0.0
      },
      "fixed": {
        "quantity": "money",
        "unit": "PLN"
      },
      "price": {
        "quantity": "money",
        "unit": "PLN"
      },
      "variable": {
        "quantity": "money",
        "unit": "PLN"
      }
    },
    "tests": [
      {
        "solve": "units",
        "input": {
          "fixed": 1000,
          "price": 50,
          "variable": 30
        },
        "expect": {
          "units": 50
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "finance.discount.present_value",
    "name_pl": "Wartość bieżąca: PV = FV/(1+r)^n",
    "category": "finance",
    "tags": [
      "discount"
    ],
    "forms": {
      "PV": "FV/((1+r)^n)"
    },
    "variables": {
      "PV": {
        "quantity": "money",
        "unit": "PLN"
      },
      "FV": {
        "quantity": "money",
        "unit": "PLN"
      },
      "r": {
        "quantity": "rate",
        "unit": "1"
      },
      "n": {
        "quantity": "periods",
        "unit": "1",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "PV",
        "input": {
          "FV": 1210,
          "r": 0.1,
          "n": 2
        },
        "expect": {
          "PV": 1000
        },
        "tolerance": 1e-09
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "finance.inflation.real_return",
    "name_pl": "Realna stopa zwrotu: (1+nom)/(1+infl) - 1",
    "category": "finance",
    "tags": [
      "inflation"
    ],
    "forms": {
      "r_real": "(1+r_nom)/(1+infl) - 1"
    },
    "variables": {
      "r_real": {
        "quantity": "rate",
        "unit": "1"
      },
      "r_nom": {
        "quantity": "rate",
        "unit": "1"
      },
      "infl": {
        "quantity": "rate",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "r_real",
        "input": {
          "r_nom": 0.1,
          "infl": 0.05
        },
        "expect": {
          "r_real": 0.04761904761904767
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "finance.fee_effective_return",
    "name_pl": "Zwrot po opłacie: r_net = (1+r_gross)*(1-fee) - 1",
    "category": "finance",
    "tags": [
      "fees"
    ],
    "forms": {
      "r_net": "(1+r_gross)*(1-fee) - 1"
    },
    "variables": {
      "r_net": {
        "quantity": "rate",
        "unit": "1"
      },
      "r_gross": {
        "quantity": "rate",
        "unit": "1"
      },
      "fee": {
        "quantity": "rate",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "r_net",
        "input": {
          "r_gross": 0.1,
          "fee": 0.01
        },
        "expect": {
          "r_net": 0.08899999999999997
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "finance.tax.capital_gains",
    "name_pl": "Podatek od zysków kapitałowych: tax = profit * rate",
    "category": "finance",
    "tags": [
      "tax"
    ],
    "forms": {
      "tax": "profit*rate"
    },
    "variables": {
      "tax": {
        "quantity": "money",
        "unit": "PLN"
      },
      "profit": {
        "quantity": "money",
        "unit": "PLN"
      },
      "rate": {
        "quantity": "rate",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "tax",
        "input": {
          "profit": 1000,
          "rate": 0.19
        },
        "expect": {
          "tax": 190
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "finance.dca.total_invested",
    "name_pl": "DCA: suma wpłat = pmt * n",
    "category": "finance",
    "tags": [
      "dca"
    ],
    "forms": {
      "sum": "pmt*n"
    },
    "variables": {
      "sum": {
        "quantity": "money",
        "unit": "PLN"
      },
      "pmt": {
        "quantity": "money",
        "unit": "PLN"
      },
      "n": {
        "quantity": "periods",
        "unit": "1",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "sum",
        "input": {
          "pmt": 500,
          "n": 12
        },
        "expect": {
          "sum": 6000
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "finance.dca.future_value_approx",
    "name_pl": "DCA: przybliżone FV (renta): FV = pmt * ((1+r)^n - 1)/r",
    "category": "finance",
    "tags": [
      "dca"
    ],
    "forms": {
      "FV": "pmt*((1+r)^n - 1)/r"
    },
    "variables": {
      "FV": {
        "quantity": "money",
        "unit": "PLN"
      },
      "pmt": {
        "quantity": "money",
        "unit": "PLN"
      },
      "r": {
        "quantity": "rate",
        "unit": "1"
      },
      "n": {
        "quantity": "periods",
        "unit": "1",
        "min": 1.0
      }
    },
    "tests": [
      {
        "solve": "FV",
        "input": {
          "pmt": 100,
          "r": 0.01,
          "n": 12
        },
        "expect": {
          "FV": 1268.2503013196979
        },
        "tolerance": 1e-09
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "finance.currency.spread",
    "name_pl": "Spread: (sell - buy)/buy",
    "category": "finance",
    "tags": [
      "fx"
    ],
    "forms": {
      "spread": "(sell-buy)/buy"
    },
    "variables": {
      "spread": {
        "quantity": "rate",
        "unit": "1"
      },
      "buy": {
        "quantity": "money",
        "unit": "PLN"
      },
      "sell": {
        "quantity": "money",
        "unit": "PLN"
      }
    },
    "tests": [
      {
        "solve": "spread",
        "input": {
          "buy": 4.0,
          "sell": 4.1
        },
        "expect": {
          "spread": 0.025
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "finance.loan.remaining_balance_one_period",
    "name_pl": "Saldo po 1 okresie: B1 = PV(1+r) - PMT",
    "category": "finance",
    "tags": [
      "loan"
    ],
    "forms": {
      "B1": "PV*(1+r) - PMT"
    },
    "variables": {
      "B1": {
        "quantity": "money",
        "unit": "PLN"
      },
      "PV": {
        "quantity": "money",
        "unit": "PLN"
      },
      "r": {
        "quantity": "rate",
        "unit": "1"
      },
      "PMT": {
        "quantity": "money",
        "unit": "PLN"
      }
    },
    "tests": [
      {
        "solve": "B1",
        "input": {
          "PV": 1000,
          "r": 0.1,
          "PMT": 200
        },
        "expect": {
          "B1": 900
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "finance.payback_period",
    "name_pl": "Okres zwrotu (prosty): payback = cost / annual_cashflow",
    "category": "finance",
    "tags": [
      "business"
    ],
    "forms": {
      "pb": "cost/cf"
    },
    "variables": {
      "pb": {
        "quantity": "years",
        "unit": "1",
        "min": 0.0
      },
      "cost": {
        "quantity": "money",
        "unit": "PLN"
      },
      "cf": {
        "quantity": "money",
        "unit": "PLN"
      }
    },
    "tests": [
      {
        "solve": "pb",
        "input": {
          "cost": 1000,
          "cf": 250
        },
        "expect": {
          "pb": 4
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "finance.risk.sharpe",
    "name_pl": "Sharpe: (r_port - r_free)/sd",
    "category": "finance",
    "tags": [
      "risk"
    ],
    "forms": {
      "sharpe": "(r_port - r_free)/sd"
    },
    "variables": {
      "sharpe": {
        "quantity": "value",
        "unit": "1"
      },
      "r_port": {
        "quantity": "rate",
        "unit": "1"
      },
      "r_free": {
        "quantity": "rate",
        "unit": "1"
      },
      "sd": {
        "quantity": "rate",
        "unit": "1",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "sharpe",
        "input": {
          "r_port": 0.12,
          "r_free": 0.02,
          "sd": 0.1
        },
        "expect": {
          "sharpe": 1.0
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "finance.risk.drawdown",
    "name_pl": "Obsunięcie kapitału: dd = (peak - trough)/peak",
    "category": "finance",
    "tags": [
      "risk"
    ],
    "forms": {
      "dd": "(peak-trough)/peak"
    },
    "variables": {
      "dd": {
        "quantity": "rate",
        "unit": "1"
      },
      "peak": {
        "quantity": "money",
        "unit": "PLN"
      },
      "trough": {
        "quantity": "money",
        "unit": "PLN"
      }
    },
    "tests": [
      {
        "solve": "dd",
        "input": {
          "peak": 100,
          "trough": 80
        },
        "expect": {
          "dd": 0.2
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "finance.portfolio.weighted_return2",
    "name_pl": "Zwrot portfela (2 aktywa): r = w1 r1 + w2 r2",
    "category": "finance",
    "tags": [
      "portfolio"
    ],
    "forms": {
      "r": "w1*r1 + w2*r2"
    },
    "variables": {
      "r": {
        "quantity": "rate",
        "unit": "1"
      },
      "w1": {
        "quantity": "ratio",
        "unit": "1",
        "min": 0.0,
        "max": 1.0
      },
      "w2": {
        "quantity": "ratio",
        "unit": "1",
        "min": 0.0,
        "max": 1.0
      },
      "r1": {
        "quantity": "rate",
        "unit": "1"
      },
      "r2": {
        "quantity": "rate",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "r",
        "input": {
          "w1": 0.6,
          "w2": 0.4,
          "r1": 0.1,
          "r2": 0.0
        },
        "expect": {
          "r": 0.06
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "finance.trading.position_size_risk",
    "name_pl": "Wielkość pozycji: size = risk_amount / stop_distance",
    "category": "finance",
    "tags": [
      "trading"
    ],
    "forms": {
      "size": "risk/stop"
    },
    "variables": {
      "size": {
        "quantity": "value",
        "unit": "1",
        "min": 0.0
      },
      "risk": {
        "quantity": "money",
        "unit": "PLN"
      },
      "stop": {
        "quantity": "money",
        "unit": "PLN",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "size",
        "input": {
          "risk": 100,
          "stop": 2
        },
        "expect": {
          "size": 50
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "finance.trading.r_multiple",
    "name_pl": "R-multiple: R = profit / risk",
    "category": "finance",
    "tags": [
      "trading"
    ],
    "forms": {
      "R": "profit/risk"
    },
    "variables": {
      "R": {
        "quantity": "value",
        "unit": "1"
      },
      "profit": {
        "quantity": "money",
        "unit": "PLN"
      },
      "risk": {
        "quantity": "money",
        "unit": "PLN"
      }
    },
    "tests": [
      {
        "solve": "R",
        "input": {
          "profit": 200,
          "risk": 100
        },
        "expect": {
          "R": 2
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "finance.compound.continuous",
    "name_pl": "Kapitalizacja ciągła: FV = PV * exp(r t)",
    "category": "finance",
    "tags": [
      "interest"
    ],
    "forms": {
      "FV": "PV*exp(r*t)"
    },
    "variables": {
      "FV": {
        "quantity": "money",
        "unit": "PLN"
      },
      "PV": {
        "quantity": "money",
        "unit": "PLN"
      },
      "r": {
        "quantity": "rate",
        "unit": "1"
      },
      "t": {
        "quantity": "time_years",
        "unit": "1",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "FV",
        "input": {
          "PV": 1000,
          "r": 0.0,
          "t": 10
        },
        "expect": {
          "FV": 1000
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "health.bmr.mifflin_male",
    "name_pl": "BMR (Mifflin-St Jeor, mężczyzna): kcal/d = 10*kg + 6.25*cm - 5*age + 5",
    "category": "health",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "nutrition",
      "bmr"
    ],
    "forms": {
      "bmr": "10*kg + 6.25*cm - 5*age + 5"
    },
    "variables": {
      "bmr": {
        "kind": "energy",
        "unit": "kcal/day"
      },
      "kg": {
        "kind": "mass",
        "unit": "kg",
        "min": 0.1
      },
      "cm": {
        "kind": "length",
        "unit": "cm",
        "min": 1
      },
      "age": {
        "kind": "years",
        "unit": "y",
        "min": 1
      }
    },
    "tests": [
      {
        "solve": "bmr",
        "input": {
          "kg": 80,
          "cm": 180,
          "age": 37
        },
        "expect": {
          "bmr": 1745.0
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "health.bmr.mifflin_female",
    "name_pl": "BMR (Mifflin-St Jeor, kobieta): kcal/d = 10*kg + 6.25*cm - 5*age - 161",
    "category": "health",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "nutrition",
      "bmr"
    ],
    "forms": {
      "bmr": "10*kg + 6.25*cm - 5*age - 161"
    },
    "variables": {
      "bmr": {
        "kind": "energy",
        "unit": "kcal/day"
      },
      "kg": {
        "kind": "mass",
        "unit": "kg",
        "min": 0.1
      },
      "cm": {
        "kind": "length",
        "unit": "cm",
        "min": 1
      },
      "age": {
        "kind": "years",
        "unit": "y",
        "min": 1
      }
    },
    "tests": [
      {
        "solve": "bmr",
        "input": {
          "kg": 65,
          "cm": 165,
          "age": 30
        },
        "expect": {
          "bmr": 1370.25
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "health.tdee",
    "name_pl": "TDEE: kcal/d = BMR * activity",
    "category": "health",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "nutrition",
      "tdee"
    ],
    "forms": {
      "tdee": "bmr*activity"
    },
    "variables": {
      "tdee": {
        "kind": "energy",
        "unit": "kcal/day"
      },
      "bmr": {
        "kind": "energy",
        "unit": "kcal/day",
        "min": 0
      },
      "activity": {
        "kind": "ratio",
        "unit": "1",
        "min": 1.0,
        "max": 3.0
      }
    },
    "tests": [
      {
        "solve": "tdee",
        "input": {
          "bmr": 1800,
          "activity": 1.55
        },
        "expect": {
          "tdee": 2790
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "health.hr.max_simple",
    "name_pl": "Tętno maksymalne (upro.): HRmax = 220 - age",
    "category": "health",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "training",
      "heart_rate"
    ],
    "forms": {
      "hrmax": "220-age"
    },
    "variables": {
      "hrmax": {
        "kind": "rate",
        "unit": "bpm"
      },
      "age": {
        "kind": "years",
        "unit": "y",
        "min": 1
      }
    },
    "tests": [
      {
        "solve": "hrmax",
        "input": {
          "age": 40
        },
        "expect": {
          "hrmax": 180
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "health.hr.zone",
    "name_pl": "Strefa tętna: HR = HRmax * intensity",
    "category": "health",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "training",
      "heart_rate"
    ],
    "forms": {
      "hr": "hrmax*intensity"
    },
    "variables": {
      "hr": {
        "kind": "rate",
        "unit": "bpm"
      },
      "hrmax": {
        "kind": "rate",
        "unit": "bpm",
        "min": 1
      },
      "intensity": {
        "kind": "ratio",
        "unit": "1",
        "min": 0,
        "max": 1
      }
    },
    "tests": [
      {
        "solve": "hr",
        "input": {
          "hrmax": 180,
          "intensity": 0.7
        },
        "expect": {
          "hr": 126
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "health.whr",
    "name_pl": "WHR (waist/hip): whr = waist / hip",
    "category": "health",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "metrics",
      "anthropometry"
    ],
    "forms": {
      "whr": "waist/hip"
    },
    "variables": {
      "whr": {
        "kind": "ratio",
        "unit": "1"
      },
      "waist": {
        "kind": "length",
        "unit": "cm",
        "min": 0.1
      },
      "hip": {
        "kind": "length",
        "unit": "cm",
        "min": 0.1
      }
    },
    "tests": [
      {
        "solve": "whr",
        "input": {
          "waist": 80,
          "hip": 100
        },
        "expect": {
          "whr": 0.8
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "health.bodyfat.us_navy_male",
    "name_pl": "Tkanka tłuszczowa (US Navy, mężczyzna): % = 86.010*log10(waist-neck) - 70.041*log10(height) + 36.76",
    "category": "health",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "metrics",
      "bodyfat"
    ],
    "forms": {
      "bf": "86.010*log10(waist-neck) - 70.041*log10(height) + 36.76"
    },
    "variables": {
      "bf": {
        "kind": "percent",
        "unit": "%"
      },
      "waist": {
        "kind": "length",
        "unit": "cm",
        "min": 0.1
      },
      "neck": {
        "kind": "length",
        "unit": "cm",
        "min": 0.1
      },
      "height": {
        "kind": "length",
        "unit": "cm",
        "min": 0.1
      }
    },
    "tests": [
      {
        "solve": "bf",
        "input": {
          "waist": 90,
          "neck": 40,
          "height": 180
        },
        "expect": {
          "bf": 24.92686854300033
        },
        "tolerance": 1e-06
      }
    ]
  },
  {
    "id": "health.bodyfat.us_navy_female",
    "name_pl": "Tkanka tłuszczowa (US Navy, kobieta): % = 163.205*log10(waist+hip-neck) - 97.684*log10(height) - 78.387",
    "category": "health",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "metrics",
      "bodyfat"
    ],
    "forms": {
      "bf": "163.205*log10(waist+hip-neck) - 97.684*log10(height) - 78.387"
    },
    "variables": {
      "bf": {
        "kind": "percent",
        "unit": "%"
      },
      "waist": {
        "kind": "length",
        "unit": "cm",
        "min": 0.1
      },
      "hip": {
        "kind": "length",
        "unit": "cm",
        "min": 0.1
      },
      "neck": {
        "kind": "length",
        "unit": "cm",
        "min": 0.1
      },
      "height": {
        "kind": "length",
        "unit": "cm",
        "min": 0.1
      }
    },
    "tests": [
      {
        "solve": "bf",
        "input": {
          "waist": 70,
          "hip": 95,
          "neck": 35,
          "height": 165
        },
        "expect": {
          "bf": 50.00642320664616
        },
        "tolerance": 1e-06
      }
    ]
  },
  {
    "id": "hvac.heat_loss_wall",
    "name_pl": "Straty ciepła przez przegrodę: Q = U * A * dT",
    "category": "hvac",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "building",
      "heat"
    ],
    "forms": {
      "Q": "U*A*dT"
    },
    "variables": {
      "Q": {
        "kind": "power",
        "unit": "W"
      },
      "U": {
        "kind": "u_value",
        "unit": "W/(m^2*K)",
        "min": 0
      },
      "A": {
        "kind": "area",
        "unit": "m^2",
        "min": 0
      },
      "dT": {
        "kind": "temperature_diff",
        "unit": "K",
        "min": 0
      }
    },
    "tests": [
      {
        "solve": "Q",
        "input": {
          "U": 0.3,
          "A": 50,
          "dT": 20
        },
        "expect": {
          "Q": 300
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "hvac.u_value_from_r",
    "name_pl": "Współczynnik U z oporu cieplnego: U = 1 / R",
    "category": "hvac",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "building",
      "insulation"
    ],
    "forms": {
      "U": "1/R"
    },
    "variables": {
      "U": {
        "kind": "u_value",
        "unit": "W/(m^2*K)"
      },
      "R": {
        "kind": "thermal_resistance",
        "unit": "(m^2*K)/W",
        "min": 1e-06
      }
    },
    "tests": [
      {
        "solve": "U",
        "input": {
          "R": 5
        },
        "expect": {
          "U": 0.2
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "hvac.water_heating_power",
    "name_pl": "Moc do podgrzania wody: P = m_dot * c * dT (c≈4186 J/kgK)",
    "category": "hvac",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "water",
      "heating"
    ],
    "forms": {
      "P": "m_dot*c*dT"
    },
    "variables": {
      "P": {
        "kind": "power",
        "unit": "W"
      },
      "m_dot": {
        "kind": "mass_flow",
        "unit": "kg/s",
        "min": 0
      },
      "dT": {
        "kind": "temperature_diff",
        "unit": "K",
        "min": 0
      },
      "c": {
        "kind": "const",
        "unit": "J/(kg*K)",
        "const": true,
        "value": 4186
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "m_dot": 0.1,
          "dT": 30
        },
        "expect": {
          "P": 12558.0
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "hvac.dew_point_magnus",
    "name_pl": "Punkt rosy (Magnus, °C): Td = (b*γ)/(a-γ), γ=ln(RH/100)+a*T/(b+T)",
    "category": "hvac",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "humidity",
      "dew_point"
    ],
    "forms": {
      "g": "ln(RH/100) + a*T/(b+T)",
      "Td": "(b*g)/(a-g)"
    },
    "variables": {
      "Td": {
        "kind": "temperature",
        "unit": "C"
      },
      "T": {
        "kind": "temperature",
        "unit": "C"
      },
      "RH": {
        "kind": "humidity",
        "unit": "%",
        "min": 0.1,
        "max": 100
      },
      "a": {
        "kind": "const",
        "unit": "1",
        "const": true,
        "value": 17.62
      },
      "b": {
        "kind": "const",
        "unit": "C",
        "const": true,
        "value": 243.12
      },
      "g": {
        "kind": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "Td",
        "input": {
          "T": 20,
          "RH": 50
        },
        "expect": {
          "Td": 9.255174598981256
        },
        "tolerance": 1e-06
      }
    ]
  },
  {
    "id": "it.data.bytes_from_bits",
    "name_pl": "Bajty z bitów: bytes = bits / 8",
    "category": "it",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "data",
      "basics"
    ],
    "forms": {
      "bytes": "bits/8"
    },
    "variables": {
      "bytes": {
        "kind": "data",
        "unit": "B"
      },
      "bits": {
        "kind": "data",
        "unit": "bit",
        "min": 0
      }
    },
    "tests": [
      {
        "solve": "bytes",
        "input": {
          "bits": 80
        },
        "expect": {
          "bytes": 10
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "it.data.mib_to_mb",
    "name_pl": "MiB -> MB: MB = MiB * 1.048576",
    "category": "it",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "data",
      "units"
    ],
    "forms": {
      "MB": "MiB*1.048576"
    },
    "variables": {
      "MB": {
        "kind": "data",
        "unit": "MB"
      },
      "MiB": {
        "kind": "data",
        "unit": "MiB",
        "min": 0
      }
    },
    "tests": [
      {
        "solve": "MB",
        "input": {
          "MiB": 100
        },
        "expect": {
          "MB": 104.8576
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "it.bandwidth.transfer_time",
    "name_pl": "Czas transferu: time_s = (size_bits) / (bandwidth_bps)",
    "category": "it",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "network",
      "bandwidth"
    ],
    "forms": {
      "t": "bits/bps"
    },
    "variables": {
      "t": {
        "kind": "time",
        "unit": "s"
      },
      "bits": {
        "kind": "data",
        "unit": "bit",
        "min": 0
      },
      "bps": {
        "kind": "rate",
        "unit": "bit/s",
        "min": 1e-06
      }
    },
    "tests": [
      {
        "solve": "t",
        "input": {
          "bits": 1000000,
          "bps": 1000000
        },
        "expect": {
          "t": 1.0
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "it.bandwidth.throughput_from_size_time",
    "name_pl": "Przepustowość: bps = bits / time_s",
    "category": "it",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "network",
      "bandwidth"
    ],
    "forms": {
      "bps": "bits/t"
    },
    "variables": {
      "bps": {
        "kind": "rate",
        "unit": "bit/s"
      },
      "bits": {
        "kind": "data",
        "unit": "bit",
        "min": 0
      },
      "t": {
        "kind": "time",
        "unit": "s",
        "min": 1e-06
      }
    },
    "tests": [
      {
        "solve": "bps",
        "input": {
          "bits": 2000000,
          "t": 2
        },
        "expect": {
          "bps": 1000000
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "it.network.latency_rtt_half",
    "name_pl": "Oszacowanie 1-way z RTT: one_way ≈ rtt/2",
    "category": "it",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "network",
      "latency"
    ],
    "forms": {
      "one": "rtt/2"
    },
    "variables": {
      "one": {
        "kind": "time",
        "unit": "ms"
      },
      "rtt": {
        "kind": "time",
        "unit": "ms",
        "min": 0
      }
    },
    "tests": [
      {
        "solve": "one",
        "input": {
          "rtt": 20
        },
        "expect": {
          "one": 10
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "it.requests.rps",
    "name_pl": "RPS: rps = requests / seconds",
    "category": "it",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "perf",
      "backend"
    ],
    "forms": {
      "rps": "req/t"
    },
    "variables": {
      "rps": {
        "kind": "rate",
        "unit": "1/s"
      },
      "req": {
        "kind": "count",
        "unit": "1",
        "min": 0
      },
      "t": {
        "kind": "time",
        "unit": "s",
        "min": 1e-06
      }
    },
    "tests": [
      {
        "solve": "rps",
        "input": {
          "req": 1000,
          "t": 10
        },
        "expect": {
          "rps": 100
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "it.perf.p95_from_histogram_linear",
    "name_pl": "Percentyl (aproksymacja liniowa): p = min + (max-min)*q (q w [0,1])",
    "category": "it",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "perf",
      "stats",
      "approx"
    ],
    "forms": {
      "p": "min + (max-min)*q"
    },
    "variables": {
      "p": {
        "kind": "time",
        "unit": "ms"
      },
      "min": {
        "kind": "time",
        "unit": "ms"
      },
      "max": {
        "kind": "time",
        "unit": "ms"
      },
      "q": {
        "kind": "ratio",
        "unit": "1",
        "min": 0,
        "max": 1
      }
    },
    "tests": [
      {
        "solve": "p",
        "input": {
          "min": 10,
          "max": 110,
          "q": 0.95
        },
        "expect": {
          "p": 105
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "it.storage.raid1_usable",
    "name_pl": "RAID1: użyteczna pojemność = min(disk_i)",
    "category": "it",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "storage",
      "raid",
      "note"
    ],
    "forms": {
      "usable": "mincap"
    },
    "variables": {
      "usable": {
        "kind": "data",
        "unit": "TB"
      },
      "mincap": {
        "kind": "data",
        "unit": "TB",
        "min": 0
      }
    },
    "tests": [
      {
        "solve": "usable",
        "input": {
          "mincap": 4
        },
        "expect": {
          "usable": 4
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "it.backup.retention_gfs_simple",
    "name_pl": "Retencja backupów (upro.): total = daily*D + weekly*W + monthly*M",
    "category": "it",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "ops",
      "backup"
    ],
    "forms": {
      "total": "daily*D + weekly*W + monthly*M"
    },
    "variables": {
      "total": {
        "kind": "count",
        "unit": "1"
      },
      "daily": {
        "kind": "count",
        "unit": "1",
        "min": 0
      },
      "weekly": {
        "kind": "count",
        "unit": "1",
        "min": 0
      },
      "monthly": {
        "kind": "count",
        "unit": "1",
        "min": 0
      },
      "D": {
        "kind": "count",
        "unit": "1",
        "min": 0
      },
      "W": {
        "kind": "count",
        "unit": "1",
        "min": 0
      },
      "M": {
        "kind": "count",
        "unit": "1",
        "min": 0
      }
    },
    "tests": [
      {
        "solve": "total",
        "input": {
          "daily": 1,
          "weekly": 1,
          "monthly": 1,
          "D": 7,
          "W": 4,
          "M": 12
        },
        "expect": {
          "total": 23
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "it.signal.db_from_ratio_power",
    "name_pl": "dB (moc): dB = 10 * log10(P2/P1)",
    "category": "it",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "signal",
      "db"
    ],
    "forms": {
      "db": "10*log10(P2/P1)"
    },
    "variables": {
      "db": {
        "kind": "db",
        "unit": "dB"
      },
      "P1": {
        "kind": "power",
        "unit": "W",
        "min": 1e-12
      },
      "P2": {
        "kind": "power",
        "unit": "W",
        "min": 1e-12
      }
    },
    "tests": [
      {
        "solve": "db",
        "input": {
          "P1": 1,
          "P2": 10
        },
        "expect": {
          "db": 10
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "it.signal.db_from_ratio_voltage",
    "name_pl": "dB (napięcie): dB = 20 * log10(V2/V1)",
    "category": "it",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "signal",
      "db"
    ],
    "forms": {
      "db": "20*log10(V2/V1)"
    },
    "variables": {
      "db": {
        "kind": "db",
        "unit": "dB"
      },
      "V1": {
        "kind": "voltage",
        "unit": "V",
        "min": 1e-12
      },
      "V2": {
        "kind": "voltage",
        "unit": "V",
        "min": 1e-12
      }
    },
    "tests": [
      {
        "solve": "db",
        "input": {
          "V1": 1,
          "V2": 10
        },
        "expect": {
          "db": 20
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "math.constants_pi",
    "name_pl": "Stała pi",
    "category": "math",
    "tags": [
      "constants"
    ],
    "forms": {
      "pi": "pi"
    },
    "variables": {
      "pi": {
        "quantity": "constant",
        "unit": "1",
        "const": true,
        "value": 3.141592653589793
      }
    },
    "tests": [
      {
        "solve": "pi",
        "input": {},
        "expect": {
          "pi": 3.141592653589793
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.constants_e",
    "name_pl": "Stała e",
    "category": "math",
    "tags": [
      "constants"
    ],
    "forms": {
      "e": "e"
    },
    "variables": {
      "e": {
        "quantity": "constant",
        "unit": "1",
        "const": true,
        "value": 2.718281828459045
      }
    },
    "tests": [
      {
        "solve": "e",
        "input": {},
        "expect": {
          "e": 2.718281828459045
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.algebra.linear_y",
    "name_pl": "Równanie prostej: y = ax + b",
    "category": "math",
    "tags": [
      "algebra",
      "linear"
    ],
    "forms": {
      "y": "a*x + b",
      "a": "(y - b)/x",
      "b": "y - a*x"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "a": {
        "quantity": "slope",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      },
      "b": {
        "quantity": "intercept",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "a": 2,
          "x": 3,
          "b": 1
        },
        "expect": {
          "y": 7
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.algebra.quadratic_discriminant",
    "name_pl": "Delta równania kwadratowego",
    "category": "math",
    "tags": [
      "algebra",
      "quadratic"
    ],
    "forms": {
      "D": "b^2 - 4*a*c"
    },
    "variables": {
      "D": {
        "quantity": "value",
        "unit": "1"
      },
      "a": {
        "quantity": "value",
        "unit": "1"
      },
      "b": {
        "quantity": "value",
        "unit": "1"
      },
      "c": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "D",
        "input": {
          "a": 1,
          "b": -3,
          "c": 2
        },
        "expect": {
          "D": 1
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.algebra.quadratic_root1",
    "name_pl": "Pierwiastek x1 równania kwadratowego",
    "category": "math",
    "tags": [
      "algebra",
      "quadratic"
    ],
    "forms": {
      "x1": "(-b - sqrt(b^2 - 4*a*c)) / (2*a)"
    },
    "variables": {
      "x1": {
        "quantity": "value",
        "unit": "1"
      },
      "a": {
        "quantity": "value",
        "unit": "1"
      },
      "b": {
        "quantity": "value",
        "unit": "1"
      },
      "c": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "x1",
        "input": {
          "a": 1,
          "b": -3,
          "c": 2
        },
        "expect": {
          "x1": 1
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.algebra.quadratic_root2",
    "name_pl": "Pierwiastek x2 równania kwadratowego",
    "category": "math",
    "tags": [
      "algebra",
      "quadratic"
    ],
    "forms": {
      "x2": "(-b + sqrt(b^2 - 4*a*c)) / (2*a)"
    },
    "variables": {
      "x2": {
        "quantity": "value",
        "unit": "1"
      },
      "a": {
        "quantity": "value",
        "unit": "1"
      },
      "b": {
        "quantity": "value",
        "unit": "1"
      },
      "c": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "x2",
        "input": {
          "a": 1,
          "b": -3,
          "c": 2
        },
        "expect": {
          "x2": 2
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.square_area",
    "name_pl": "Pole kwadratu",
    "category": "math",
    "tags": [
      "geometry",
      "2d"
    ],
    "forms": {
      "A": "a^2"
    },
    "variables": {
      "A": {
        "quantity": "area",
        "unit": "m^2",
        "min": 0.0
      },
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "A",
        "input": {
          "a": 2
        },
        "expect": {
          "A": 4
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.square_perimeter",
    "name_pl": "Obwód kwadratu",
    "category": "math",
    "tags": [
      "geometry",
      "2d"
    ],
    "forms": {
      "P": "4*a"
    },
    "variables": {
      "P": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "a": 2
        },
        "expect": {
          "P": 8
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.rectangle_area",
    "name_pl": "Pole prostokąta",
    "category": "math",
    "tags": [
      "geometry",
      "2d"
    ],
    "forms": {
      "A": "a*b"
    },
    "variables": {
      "A": {
        "quantity": "area",
        "unit": "m^2",
        "min": 0.0
      },
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "b": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "A",
        "input": {
          "a": 3,
          "b": 2
        },
        "expect": {
          "A": 6
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.rectangle_perimeter",
    "name_pl": "Obwód prostokąta",
    "category": "math",
    "tags": [
      "geometry",
      "2d"
    ],
    "forms": {
      "P": "2*(a+b)"
    },
    "variables": {
      "P": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "b": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "a": 3,
          "b": 2
        },
        "expect": {
          "P": 10
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.triangle_area_base_height",
    "name_pl": "Pole trójkąta (podstawa i wysokość)",
    "category": "math",
    "tags": [
      "geometry",
      "2d"
    ],
    "forms": {
      "A": "0.5*b*h"
    },
    "variables": {
      "A": {
        "quantity": "area",
        "unit": "m^2",
        "min": 0.0
      },
      "b": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "h": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "A",
        "input": {
          "b": 4,
          "h": 3
        },
        "expect": {
          "A": 6
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.circle_area",
    "name_pl": "Pole koła",
    "category": "math",
    "tags": [
      "geometry",
      "2d"
    ],
    "forms": {
      "A": "pi*r^2"
    },
    "variables": {
      "A": {
        "quantity": "area",
        "unit": "m^2",
        "min": 0.0
      },
      "r": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "pi": {
        "quantity": "constant",
        "unit": "1",
        "const": true,
        "value": 3.141592653589793
      }
    },
    "tests": [
      {
        "solve": "A",
        "input": {
          "r": 2,
          "pi": 3.141592653589793
        },
        "expect": {
          "A": 12.566370614359172
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.circle_circumference",
    "name_pl": "Obwód koła",
    "category": "math",
    "tags": [
      "geometry",
      "2d"
    ],
    "forms": {
      "C": "2*pi*r"
    },
    "variables": {
      "C": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "r": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "pi": {
        "quantity": "constant",
        "unit": "1",
        "const": true,
        "value": 3.141592653589793
      }
    },
    "tests": [
      {
        "solve": "C",
        "input": {
          "r": 2,
          "pi": 3.141592653589793
        },
        "expect": {
          "C": 12.566370614359172
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.pythagoras_c",
    "name_pl": "Twierdzenie Pitagorasa (przeciwprostokątna)",
    "category": "math",
    "tags": [
      "geometry",
      "2d",
      "triangle"
    ],
    "forms": {
      "c": "sqrt(a^2 + b^2)"
    },
    "variables": {
      "c": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "b": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "c",
        "input": {
          "a": 3,
          "b": 4
        },
        "expect": {
          "c": 5
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.distance_points",
    "name_pl": "Odległość między punktami (2D)",
    "category": "math",
    "tags": [
      "geometry",
      "distance"
    ],
    "forms": {
      "d": "sqrt((x2-x1)^2 + (y2-y1)^2)"
    },
    "variables": {
      "d": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "x1": {
        "quantity": "length",
        "unit": "m"
      },
      "y1": {
        "quantity": "length",
        "unit": "m"
      },
      "x2": {
        "quantity": "length",
        "unit": "m"
      },
      "y2": {
        "quantity": "length",
        "unit": "m"
      }
    },
    "tests": [
      {
        "solve": "d",
        "input": {
          "x1": 0,
          "y1": 0,
          "x2": 3,
          "y2": 4
        },
        "expect": {
          "d": 5
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry3d.cube_volume",
    "name_pl": "Objętość sześcianu",
    "category": "math",
    "tags": [
      "geometry",
      "3d"
    ],
    "forms": {
      "V": "a^3"
    },
    "variables": {
      "V": {
        "quantity": "volume",
        "unit": "m^3",
        "min": 0.0
      },
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "V",
        "input": {
          "a": 3
        },
        "expect": {
          "V": 27
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry3d.cube_surface",
    "name_pl": "Pole powierzchni sześcianu",
    "category": "math",
    "tags": [
      "geometry",
      "3d"
    ],
    "forms": {
      "A": "6*a^2"
    },
    "variables": {
      "A": {
        "quantity": "area",
        "unit": "m^2",
        "min": 0.0
      },
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "A",
        "input": {
          "a": 2
        },
        "expect": {
          "A": 24
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry3d.sphere_volume",
    "name_pl": "Objętość kuli",
    "category": "math",
    "tags": [
      "geometry",
      "3d"
    ],
    "forms": {
      "V": "(4/3)*pi*r^3"
    },
    "variables": {
      "V": {
        "quantity": "volume",
        "unit": "m^3",
        "min": 0.0
      },
      "r": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "pi": {
        "quantity": "constant",
        "unit": "1",
        "const": true,
        "value": 3.141592653589793
      }
    },
    "tests": [
      {
        "solve": "V",
        "input": {
          "r": 1,
          "pi": 3.141592653589793
        },
        "expect": {
          "V": 4.1887902047863905
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry3d.sphere_surface",
    "name_pl": "Pole powierzchni kuli",
    "category": "math",
    "tags": [
      "geometry",
      "3d"
    ],
    "forms": {
      "A": "4*pi*r^2"
    },
    "variables": {
      "A": {
        "quantity": "area",
        "unit": "m^2",
        "min": 0.0
      },
      "r": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "pi": {
        "quantity": "constant",
        "unit": "1",
        "const": true,
        "value": 3.141592653589793
      }
    },
    "tests": [
      {
        "solve": "A",
        "input": {
          "r": 1,
          "pi": 3.141592653589793
        },
        "expect": {
          "A": 12.566370614359172
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry3d.cylinder_volume",
    "name_pl": "Objętość walca",
    "category": "math",
    "tags": [
      "geometry",
      "3d"
    ],
    "forms": {
      "V": "pi*r^2*h"
    },
    "variables": {
      "V": {
        "quantity": "volume",
        "unit": "m^3",
        "min": 0.0
      },
      "r": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "h": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "pi": {
        "quantity": "constant",
        "unit": "1",
        "const": true,
        "value": 3.141592653589793
      }
    },
    "tests": [
      {
        "solve": "V",
        "input": {
          "r": 2,
          "h": 3,
          "pi": 3.141592653589793
        },
        "expect": {
          "V": 37.69911184307752
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.trigonometry.sin_rad",
    "name_pl": "sin(x) (radiany)",
    "category": "math",
    "tags": [
      "trigonometry"
    ],
    "forms": {
      "y": "sin(x)"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "angle",
        "unit": "rad"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": 1.5707963267948966
        },
        "expect": {
          "y": 1
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.trigonometry.cos_rad",
    "name_pl": "cos(x) (radiany)",
    "category": "math",
    "tags": [
      "trigonometry"
    ],
    "forms": {
      "y": "cos(x)"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "angle",
        "unit": "rad"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": 3.141592653589793
        },
        "expect": {
          "y": -1
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.trigonometry.tan_rad",
    "name_pl": "tan(x) (radiany)",
    "category": "math",
    "tags": [
      "trigonometry"
    ],
    "forms": {
      "y": "tan(x)"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "angle",
        "unit": "rad"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": 0
        },
        "expect": {
          "y": 0
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.trigonometry.deg_to_rad",
    "name_pl": "Stopnie na radiany",
    "category": "math",
    "tags": [
      "trigonometry"
    ],
    "forms": {
      "rad": "deg*pi/180"
    },
    "variables": {
      "rad": {
        "quantity": "angle",
        "unit": "rad"
      },
      "deg": {
        "quantity": "angle",
        "unit": "deg"
      },
      "pi": {
        "quantity": "constant",
        "unit": "1",
        "const": true,
        "value": 3.141592653589793
      }
    },
    "tests": [
      {
        "solve": "rad",
        "input": {
          "deg": 180,
          "pi": 3.141592653589793
        },
        "expect": {
          "rad": 3.141592653589793
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.trigonometry.rad_to_deg",
    "name_pl": "Radiany na stopnie",
    "category": "math",
    "tags": [
      "trigonometry"
    ],
    "forms": {
      "deg": "rad*180/pi"
    },
    "variables": {
      "deg": {
        "quantity": "angle",
        "unit": "deg"
      },
      "rad": {
        "quantity": "angle",
        "unit": "rad"
      },
      "pi": {
        "quantity": "constant",
        "unit": "1",
        "const": true,
        "value": 3.141592653589793
      }
    },
    "tests": [
      {
        "solve": "deg",
        "input": {
          "rad": 3.141592653589793,
          "pi": 3.141592653589793
        },
        "expect": {
          "deg": 180
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.sequences.arithmetic_nth",
    "name_pl": "Wyraz n-ty ciągu arytmetycznego",
    "category": "math",
    "tags": [
      "sequences",
      "arithmetic"
    ],
    "forms": {
      "an": "a1 + (n-1)*d",
      "n": "(an - a1)/d + 1",
      "d": "(an - a1)/(n-1)"
    },
    "variables": {
      "an": {
        "quantity": "value",
        "unit": "1"
      },
      "a1": {
        "quantity": "value",
        "unit": "1"
      },
      "n": {
        "quantity": "count",
        "unit": "1",
        "min": 1.0
      },
      "d": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "an",
        "input": {
          "a1": 2,
          "n": 5,
          "d": 3
        },
        "expect": {
          "an": 14
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.sequences.geometric_nth",
    "name_pl": "Wyraz n-ty ciągu geometrycznego",
    "category": "math",
    "tags": [
      "sequences",
      "geometric"
    ],
    "forms": {
      "an": "a1 * q^(n-1)",
      "q": "(an/a1)^(1/(n-1))",
      "a1": "an / q^(n-1)"
    },
    "variables": {
      "an": {
        "quantity": "value",
        "unit": "1"
      },
      "a1": {
        "quantity": "value",
        "unit": "1"
      },
      "n": {
        "quantity": "count",
        "unit": "1",
        "min": 1.0
      },
      "q": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "an",
        "input": {
          "a1": 2,
          "q": 3,
          "n": 4
        },
        "expect": {
          "an": 54
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.series.arithmetic_sum",
    "name_pl": "Suma n pierwszych wyrazów ciągu arytmetycznego",
    "category": "math",
    "tags": [
      "series",
      "arithmetic"
    ],
    "forms": {
      "S": "n*(a1+an)/2"
    },
    "variables": {
      "S": {
        "quantity": "value",
        "unit": "1"
      },
      "n": {
        "quantity": "count",
        "unit": "1",
        "min": 1.0
      },
      "a1": {
        "quantity": "value",
        "unit": "1"
      },
      "an": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "S",
        "input": {
          "n": 5,
          "a1": 2,
          "an": 14
        },
        "expect": {
          "S": 40
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.logs.change_base",
    "name_pl": "Zmiana podstawy logarytmu",
    "category": "math",
    "tags": [
      "logarithms"
    ],
    "forms": {
      "log_b_a": "ln(a)/ln(b)"
    },
    "variables": {
      "log_b_a": {
        "quantity": "value",
        "unit": "1"
      },
      "a": {
        "quantity": "value",
        "unit": "1",
        "min": 0.0
      },
      "b": {
        "quantity": "value",
        "unit": "1",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "log_b_a",
        "input": {
          "a": 8,
          "b": 2
        },
        "expect": {
          "log_b_a": 3
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.statistics.mean",
    "name_pl": "Średnia arytmetyczna (2 liczby)",
    "category": "math",
    "tags": [
      "statistics"
    ],
    "forms": {
      "mu": "(x1+x2)/2"
    },
    "variables": {
      "mu": {
        "quantity": "value",
        "unit": "1"
      },
      "x1": {
        "quantity": "value",
        "unit": "1"
      },
      "x2": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "mu",
        "input": {
          "x1": 2,
          "x2": 4
        },
        "expect": {
          "mu": 3
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.statistics.variance2",
    "name_pl": "Wariancja populacji (2 liczby)",
    "category": "math",
    "tags": [
      "statistics"
    ],
    "forms": {
      "var": "((x1-mu)^2 + (x2-mu)^2)/2"
    },
    "variables": {
      "var": {
        "quantity": "value",
        "unit": "1",
        "min": 0.0
      },
      "x1": {
        "quantity": "value",
        "unit": "1"
      },
      "x2": {
        "quantity": "value",
        "unit": "1"
      },
      "mu": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "var",
        "input": {
          "x1": 2,
          "x2": 4,
          "mu": 3
        },
        "expect": {
          "var": 1
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.statistics.stddev2",
    "name_pl": "Odchylenie standardowe (2 liczby)",
    "category": "math",
    "tags": [
      "statistics"
    ],
    "forms": {
      "sd": "sqrt(var)"
    },
    "variables": {
      "sd": {
        "quantity": "value",
        "unit": "1",
        "min": 0.0
      },
      "var": {
        "quantity": "value",
        "unit": "1",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "sd",
        "input": {
          "var": 1
        },
        "expect": {
          "sd": 1
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.regular_polygon_perimeter_n3",
    "name_pl": "Obwód wielokąta foremnego (3 boków)",
    "category": "math",
    "tags": [
      "geometry",
      "polygon",
      "regular"
    ],
    "forms": {
      "P": "3*a"
    },
    "variables": {
      "P": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "a": 2
        },
        "expect": {
          "P": 6
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.regular_polygon_area_apothem_n3",
    "name_pl": "Pole wielokąta foremnego (3 boków) z apotemą",
    "category": "math",
    "tags": [
      "geometry",
      "polygon",
      "regular"
    ],
    "forms": {
      "A": "P*ap/2",
      "P": "3*a"
    },
    "variables": {
      "A": {
        "quantity": "area",
        "unit": "m^2",
        "min": 0.0
      },
      "P": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "ap": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "A",
        "input": {
          "a": 2,
          "ap": 1,
          "P": 6
        },
        "expect": {
          "A": 3.0
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.regular_polygon_perimeter_n4",
    "name_pl": "Obwód wielokąta foremnego (4 boków)",
    "category": "math",
    "tags": [
      "geometry",
      "polygon",
      "regular"
    ],
    "forms": {
      "P": "4*a"
    },
    "variables": {
      "P": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "a": 2
        },
        "expect": {
          "P": 8
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.regular_polygon_area_apothem_n4",
    "name_pl": "Pole wielokąta foremnego (4 boków) z apotemą",
    "category": "math",
    "tags": [
      "geometry",
      "polygon",
      "regular"
    ],
    "forms": {
      "A": "P*ap/2",
      "P": "4*a"
    },
    "variables": {
      "A": {
        "quantity": "area",
        "unit": "m^2",
        "min": 0.0
      },
      "P": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "ap": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "A",
        "input": {
          "a": 2,
          "ap": 1,
          "P": 8
        },
        "expect": {
          "A": 4.0
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.regular_polygon_perimeter_n5",
    "name_pl": "Obwód wielokąta foremnego (5 boków)",
    "category": "math",
    "tags": [
      "geometry",
      "polygon",
      "regular"
    ],
    "forms": {
      "P": "5*a"
    },
    "variables": {
      "P": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "a": 2
        },
        "expect": {
          "P": 10
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.regular_polygon_area_apothem_n5",
    "name_pl": "Pole wielokąta foremnego (5 boków) z apotemą",
    "category": "math",
    "tags": [
      "geometry",
      "polygon",
      "regular"
    ],
    "forms": {
      "A": "P*ap/2",
      "P": "5*a"
    },
    "variables": {
      "A": {
        "quantity": "area",
        "unit": "m^2",
        "min": 0.0
      },
      "P": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "ap": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "A",
        "input": {
          "a": 2,
          "ap": 1,
          "P": 10
        },
        "expect": {
          "A": 5.0
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.regular_polygon_perimeter_n6",
    "name_pl": "Obwód wielokąta foremnego (6 boków)",
    "category": "math",
    "tags": [
      "geometry",
      "polygon",
      "regular"
    ],
    "forms": {
      "P": "6*a"
    },
    "variables": {
      "P": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "a": 2
        },
        "expect": {
          "P": 12
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.regular_polygon_area_apothem_n6",
    "name_pl": "Pole wielokąta foremnego (6 boków) z apotemą",
    "category": "math",
    "tags": [
      "geometry",
      "polygon",
      "regular"
    ],
    "forms": {
      "A": "P*ap/2",
      "P": "6*a"
    },
    "variables": {
      "A": {
        "quantity": "area",
        "unit": "m^2",
        "min": 0.0
      },
      "P": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "ap": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "A",
        "input": {
          "a": 2,
          "ap": 1,
          "P": 12
        },
        "expect": {
          "A": 6.0
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.regular_polygon_perimeter_n7",
    "name_pl": "Obwód wielokąta foremnego (7 boków)",
    "category": "math",
    "tags": [
      "geometry",
      "polygon",
      "regular"
    ],
    "forms": {
      "P": "7*a"
    },
    "variables": {
      "P": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "a": 2
        },
        "expect": {
          "P": 14
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.regular_polygon_area_apothem_n7",
    "name_pl": "Pole wielokąta foremnego (7 boków) z apotemą",
    "category": "math",
    "tags": [
      "geometry",
      "polygon",
      "regular"
    ],
    "forms": {
      "A": "P*ap/2",
      "P": "7*a"
    },
    "variables": {
      "A": {
        "quantity": "area",
        "unit": "m^2",
        "min": 0.0
      },
      "P": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "ap": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "A",
        "input": {
          "a": 2,
          "ap": 1,
          "P": 14
        },
        "expect": {
          "A": 7.0
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.regular_polygon_perimeter_n8",
    "name_pl": "Obwód wielokąta foremnego (8 boków)",
    "category": "math",
    "tags": [
      "geometry",
      "polygon",
      "regular"
    ],
    "forms": {
      "P": "8*a"
    },
    "variables": {
      "P": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "a": 2
        },
        "expect": {
          "P": 16
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.regular_polygon_area_apothem_n8",
    "name_pl": "Pole wielokąta foremnego (8 boków) z apotemą",
    "category": "math",
    "tags": [
      "geometry",
      "polygon",
      "regular"
    ],
    "forms": {
      "A": "P*ap/2",
      "P": "8*a"
    },
    "variables": {
      "A": {
        "quantity": "area",
        "unit": "m^2",
        "min": 0.0
      },
      "P": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "ap": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "A",
        "input": {
          "a": 2,
          "ap": 1,
          "P": 16
        },
        "expect": {
          "A": 8.0
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.regular_polygon_perimeter_n9",
    "name_pl": "Obwód wielokąta foremnego (9 boków)",
    "category": "math",
    "tags": [
      "geometry",
      "polygon",
      "regular"
    ],
    "forms": {
      "P": "9*a"
    },
    "variables": {
      "P": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "a": 2
        },
        "expect": {
          "P": 18
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.regular_polygon_area_apothem_n9",
    "name_pl": "Pole wielokąta foremnego (9 boków) z apotemą",
    "category": "math",
    "tags": [
      "geometry",
      "polygon",
      "regular"
    ],
    "forms": {
      "A": "P*ap/2",
      "P": "9*a"
    },
    "variables": {
      "A": {
        "quantity": "area",
        "unit": "m^2",
        "min": 0.0
      },
      "P": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "ap": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "A",
        "input": {
          "a": 2,
          "ap": 1,
          "P": 18
        },
        "expect": {
          "A": 9.0
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.regular_polygon_perimeter_n10",
    "name_pl": "Obwód wielokąta foremnego (10 boków)",
    "category": "math",
    "tags": [
      "geometry",
      "polygon",
      "regular"
    ],
    "forms": {
      "P": "10*a"
    },
    "variables": {
      "P": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "a": 2
        },
        "expect": {
          "P": 20
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.regular_polygon_area_apothem_n10",
    "name_pl": "Pole wielokąta foremnego (10 boków) z apotemą",
    "category": "math",
    "tags": [
      "geometry",
      "polygon",
      "regular"
    ],
    "forms": {
      "A": "P*ap/2",
      "P": "10*a"
    },
    "variables": {
      "A": {
        "quantity": "area",
        "unit": "m^2",
        "min": 0.0
      },
      "P": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "ap": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "A",
        "input": {
          "a": 2,
          "ap": 1,
          "P": 20
        },
        "expect": {
          "A": 10.0
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.regular_polygon_perimeter_n12",
    "name_pl": "Obwód wielokąta foremnego (12 boków)",
    "category": "math",
    "tags": [
      "geometry",
      "polygon",
      "regular"
    ],
    "forms": {
      "P": "12*a"
    },
    "variables": {
      "P": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "a": 2
        },
        "expect": {
          "P": 24
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.regular_polygon_area_apothem_n12",
    "name_pl": "Pole wielokąta foremnego (12 boków) z apotemą",
    "category": "math",
    "tags": [
      "geometry",
      "polygon",
      "regular"
    ],
    "forms": {
      "A": "P*ap/2",
      "P": "12*a"
    },
    "variables": {
      "A": {
        "quantity": "area",
        "unit": "m^2",
        "min": 0.0
      },
      "P": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "ap": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "A",
        "input": {
          "a": 2,
          "ap": 1,
          "P": 24
        },
        "expect": {
          "A": 12.0
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.parallelogram_area",
    "name_pl": "Pole równoległoboku",
    "category": "math",
    "tags": [
      "geometry",
      "2d"
    ],
    "forms": {
      "A": "b*h"
    },
    "variables": {
      "b": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "h": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "A": {
        "quantity": "area",
        "unit": "m^2",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "A",
        "input": {
          "b": 4,
          "h": 3
        },
        "expect": {
          "A": 12
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.trapezoid_area",
    "name_pl": "Pole trapezu",
    "category": "math",
    "tags": [
      "geometry",
      "2d"
    ],
    "forms": {
      "A": "(a+b)*h/2"
    },
    "variables": {
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "b": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "h": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "A": {
        "quantity": "area",
        "unit": "m^2",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "A",
        "input": {
          "a": 3,
          "b": 5,
          "h": 2
        },
        "expect": {
          "A": 8
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.rhombus_area_diagonals",
    "name_pl": "Pole rombu (przekątne)",
    "category": "math",
    "tags": [
      "geometry",
      "2d"
    ],
    "forms": {
      "A": "d1*d2/2"
    },
    "variables": {
      "d1": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "d2": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "A": {
        "quantity": "area",
        "unit": "m^2",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "A",
        "input": {
          "d1": 4,
          "d2": 6
        },
        "expect": {
          "A": 12
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.kite_area_diagonals",
    "name_pl": "Pole deltoidu (przekątne)",
    "category": "math",
    "tags": [
      "geometry",
      "2d"
    ],
    "forms": {
      "A": "d1*d2/2"
    },
    "variables": {
      "d1": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "d2": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "A": {
        "quantity": "area",
        "unit": "m^2",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "A",
        "input": {
          "d1": 4,
          "d2": 6
        },
        "expect": {
          "A": 12
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.ellipse_area",
    "name_pl": "Pole elipsy",
    "category": "math",
    "tags": [
      "geometry",
      "2d"
    ],
    "forms": {
      "A": "pi*a*b"
    },
    "variables": {
      "pi": {
        "quantity": "constant",
        "unit": "1",
        "const": true,
        "value": 3.141592653589793
      },
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "b": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "A": {
        "quantity": "area",
        "unit": "m^2",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "A",
        "input": {
          "a": 2,
          "b": 3,
          "pi": 3.141592653589793
        },
        "expect": {
          "A": 18.84955592153876
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.sector_area",
    "name_pl": "Pole wycinka koła",
    "category": "math",
    "tags": [
      "geometry",
      "2d"
    ],
    "forms": {
      "A": "(theta/(2*pi))*pi*r^2"
    },
    "variables": {
      "pi": {
        "quantity": "constant",
        "unit": "1",
        "const": true,
        "value": 3.141592653589793
      },
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "h": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "r": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "theta": {
        "quantity": "angle",
        "unit": "rad"
      },
      "A": {
        "quantity": "area",
        "unit": "m^2",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "A",
        "input": {
          "r": 2,
          "theta": 3.141592653589793,
          "pi": 3.141592653589793
        },
        "expect": {
          "A": 6.283185307179586
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.arc_length",
    "name_pl": "Długość łuku okręgu",
    "category": "math",
    "tags": [
      "geometry",
      "2d"
    ],
    "forms": {
      "s": "r*theta"
    },
    "variables": {
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "h": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "r": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "theta": {
        "quantity": "angle",
        "unit": "rad"
      },
      "s": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "s",
        "input": {
          "r": 2,
          "theta": 3.141592653589793
        },
        "expect": {
          "s": 6.283185307179586
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.triangle_area_heron",
    "name_pl": "Pole trójkąta (wzór Herona)",
    "category": "math",
    "tags": [
      "geometry",
      "triangle"
    ],
    "forms": {
      "A": "sqrt(s*(s-a)*(s-b)*(s-c))",
      "s": "(a+b+c)/2"
    },
    "variables": {
      "A": {
        "quantity": "area",
        "unit": "m^2",
        "min": 0.0
      },
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "b": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "c": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "s": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "A",
        "input": {
          "a": 3,
          "b": 4,
          "c": 5,
          "s": 6
        },
        "expect": {
          "A": 6
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.triangle_sine_rule",
    "name_pl": "Twierdzenie sinusów",
    "category": "math",
    "tags": [
      "geometry",
      "triangle",
      "trigonometry"
    ],
    "forms": {
      "a": "(sin(A)*b)/sin(B)",
      "b": "(sin(B)*a)/sin(A)"
    },
    "variables": {
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "b": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "A": {
        "quantity": "angle",
        "unit": "rad"
      },
      "B": {
        "quantity": "angle",
        "unit": "rad"
      }
    },
    "tests": [
      {
        "solve": "a",
        "input": {
          "b": 10,
          "A": 0.5235987755982988,
          "B": 1.0471975511965976
        },
        "expect": {
          "a": 5.773502691896257
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.triangle_cosine_rule_c",
    "name_pl": "Twierdzenie cosinusów (bok c)",
    "category": "math",
    "tags": [
      "geometry",
      "triangle",
      "trigonometry"
    ],
    "forms": {
      "c": "sqrt(a^2 + b^2 - 2*a*b*cos(C))"
    },
    "variables": {
      "c": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "a": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "b": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "C": {
        "quantity": "angle",
        "unit": "rad"
      }
    },
    "tests": [
      {
        "solve": "c",
        "input": {
          "a": 3,
          "b": 4,
          "C": 1.5707963267948966
        },
        "expect": {
          "c": 5
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.analytic.slope_two_points",
    "name_pl": "Współczynnik kierunkowy prostej przez 2 punkty",
    "category": "math",
    "tags": [
      "analytic",
      "geometry"
    ],
    "forms": {
      "a": "(y2-y1)/(x2-x1)"
    },
    "variables": {
      "a": {
        "quantity": "slope",
        "unit": "1"
      },
      "x1": {
        "quantity": "length",
        "unit": "m"
      },
      "y1": {
        "quantity": "length",
        "unit": "m"
      },
      "x2": {
        "quantity": "length",
        "unit": "m"
      },
      "y2": {
        "quantity": "length",
        "unit": "m"
      }
    },
    "tests": [
      {
        "solve": "a",
        "input": {
          "x1": 0,
          "y1": 0,
          "x2": 2,
          "y2": 4
        },
        "expect": {
          "a": 2
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.analytic.midpoint",
    "name_pl": "Środek odcinka (2D)",
    "category": "math",
    "tags": [
      "analytic",
      "geometry"
    ],
    "forms": {
      "xm": "(x1+x2)/2",
      "ym": "(y1+y2)/2"
    },
    "variables": {
      "xm": {
        "quantity": "length",
        "unit": "m"
      },
      "ym": {
        "quantity": "length",
        "unit": "m"
      },
      "x1": {
        "quantity": "length",
        "unit": "m"
      },
      "y1": {
        "quantity": "length",
        "unit": "m"
      },
      "x2": {
        "quantity": "length",
        "unit": "m"
      },
      "y2": {
        "quantity": "length",
        "unit": "m"
      }
    },
    "tests": [
      {
        "solve": "xm",
        "input": {
          "x1": 0,
          "x2": 2,
          "y1": 0,
          "y2": 4
        },
        "expect": {
          "xm": 1
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.analytic.circle_radius_from_diameter",
    "name_pl": "Promień z średnicy",
    "category": "math",
    "tags": [
      "geometry",
      "circle"
    ],
    "forms": {
      "r": "d/2",
      "d": "2*r"
    },
    "variables": {
      "r": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "d": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "r",
        "input": {
          "d": 10
        },
        "expect": {
          "r": 5
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.vectors.dot2d",
    "name_pl": "Iloczyn skalarny (2D)",
    "category": "math",
    "tags": [
      "vectors",
      "linear_algebra"
    ],
    "forms": {
      "dot": "x1*x2 + y1*y2"
    },
    "variables": {
      "dot": {
        "quantity": "value",
        "unit": "1"
      },
      "x1": {
        "quantity": "value",
        "unit": "1"
      },
      "y1": {
        "quantity": "value",
        "unit": "1"
      },
      "x2": {
        "quantity": "value",
        "unit": "1"
      },
      "y2": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "dot",
        "input": {
          "x1": 1,
          "y1": 2,
          "x2": 3,
          "y2": 4
        },
        "expect": {
          "dot": 11
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.vectors.magnitude2d",
    "name_pl": "Długość wektora (2D)",
    "category": "math",
    "tags": [
      "vectors",
      "linear_algebra"
    ],
    "forms": {
      "len": "sqrt(x^2 + y^2)"
    },
    "variables": {
      "len": {
        "quantity": "value",
        "unit": "1",
        "min": 0.0
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      },
      "y": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "len",
        "input": {
          "x": 3,
          "y": 4
        },
        "expect": {
          "len": 5
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.vectors.angle_between2d",
    "name_pl": "Kąt między wektorami (2D)",
    "category": "math",
    "tags": [
      "vectors",
      "linear_algebra",
      "trigonometry"
    ],
    "forms": {
      "theta": "acos(dot/(len1*len2))",
      "dot": "x1*x2 + y1*y2",
      "len1": "sqrt(x1^2+y1^2)",
      "len2": "sqrt(x2^2+y2^2)"
    },
    "variables": {
      "theta": {
        "quantity": "angle",
        "unit": "rad"
      },
      "dot": {
        "quantity": "value",
        "unit": "1"
      },
      "len1": {
        "quantity": "value",
        "unit": "1",
        "min": 0.0
      },
      "len2": {
        "quantity": "value",
        "unit": "1",
        "min": 0.0
      },
      "x1": {
        "quantity": "value",
        "unit": "1"
      },
      "y1": {
        "quantity": "value",
        "unit": "1"
      },
      "x2": {
        "quantity": "value",
        "unit": "1"
      },
      "y2": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "theta",
        "input": {
          "x1": 1,
          "y1": 0,
          "x2": 0,
          "y2": 1
        },
        "expect": {
          "theta": 1.5707963267948966
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.combinatorics.factorial",
    "name_pl": "Silnia (n!)",
    "category": "math",
    "tags": [
      "combinatorics"
    ],
    "forms": {
      "fact": "gamma(n+1)"
    },
    "variables": {
      "fact": {
        "quantity": "value",
        "unit": "1",
        "min": 0.0
      },
      "n": {
        "quantity": "count",
        "unit": "1",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "fact",
        "input": {
          "n": 5
        },
        "expect": {
          "fact": 120
        }
      }
    ],
    "deprecated": true,
    "replaced_by": "math.combinatorics.fact",
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.combinatorics.fact",
    "name_pl": "Silnia (n!)",
    "category": "math",
    "tags": [
      "combinatorics"
    ],
    "forms": {
      "fact": "fact(n)"
    },
    "variables": {
      "fact": {
        "quantity": "value",
        "unit": "1",
        "min": 0.0
      },
      "n": {
        "quantity": "count",
        "unit": "1",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "fact",
        "input": {
          "n": 5
        },
        "expect": {
          "fact": 120
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.combinatorics.permutations",
    "name_pl": "Permutacje bez powtórzeń (n!)",
    "category": "math",
    "tags": [
      "combinatorics"
    ],
    "forms": {
      "P": "fact(n)"
    },
    "variables": {
      "P": {
        "quantity": "count",
        "unit": "1",
        "min": 0.0
      },
      "n": {
        "quantity": "count",
        "unit": "1",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "n": 6
        },
        "expect": {
          "P": 720
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.combinatorics.variations",
    "name_pl": "Wariacje bez powtórzeń (nPk)",
    "category": "math",
    "tags": [
      "combinatorics"
    ],
    "forms": {
      "V": "fact(n)/fact(n-k)"
    },
    "variables": {
      "V": {
        "quantity": "count",
        "unit": "1",
        "min": 0.0
      },
      "n": {
        "quantity": "count",
        "unit": "1",
        "min": 0.0
      },
      "k": {
        "quantity": "count",
        "unit": "1",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "V",
        "input": {
          "n": 5,
          "k": 2
        },
        "expect": {
          "V": 20
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.combinatorics.combinations",
    "name_pl": "Kombinacje (nCk)",
    "category": "math",
    "tags": [
      "combinatorics"
    ],
    "forms": {
      "C": "fact(n)/(fact(k)*fact(n-k))"
    },
    "variables": {
      "C": {
        "quantity": "count",
        "unit": "1",
        "min": 0.0
      },
      "n": {
        "quantity": "count",
        "unit": "1",
        "min": 0.0
      },
      "k": {
        "quantity": "count",
        "unit": "1",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "C",
        "input": {
          "n": 5,
          "k": 2
        },
        "expect": {
          "C": 10
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.probability.binomial_pmf",
    "name_pl": "Rozkład dwumianowy: P(X=k)",
    "category": "math",
    "tags": [
      "probability",
      "binomial"
    ],
    "forms": {
      "p": "(fact(n)/(fact(k)*fact(n-k))) * (p1^k) * ((1-p1)^(n-k))"
    },
    "variables": {
      "p": {
        "quantity": "probability",
        "unit": "1",
        "min": 0.0,
        "max": 1.0
      },
      "n": {
        "quantity": "count",
        "unit": "1",
        "min": 0.0
      },
      "k": {
        "quantity": "count",
        "unit": "1",
        "min": 0.0
      },
      "p1": {
        "quantity": "probability",
        "unit": "1",
        "min": 0.0,
        "max": 1.0
      }
    },
    "tests": [
      {
        "solve": "p",
        "input": {
          "n": 4,
          "k": 2,
          "p1": 0.5
        },
        "expect": {
          "p": 0.375
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.arithmetic.percent_of",
    "name_pl": "Procent z liczby",
    "category": "math",
    "tags": [
      "arithmetic"
    ],
    "forms": {
      "y": "x*p/100"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      },
      "p": {
        "quantity": "percent",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": 200,
          "p": 10
        },
        "expect": {
          "y": 20
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.arithmetic.percent_change",
    "name_pl": "Zmiana procentowa",
    "category": "math",
    "tags": [
      "arithmetic"
    ],
    "forms": {
      "p": "(new-old)/old*100"
    },
    "variables": {
      "p": {
        "quantity": "percent",
        "unit": "1"
      },
      "new": {
        "quantity": "value",
        "unit": "1"
      },
      "old": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "p",
        "input": {
          "old": 100,
          "new": 120
        },
        "expect": {
          "p": 20
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.arithmetic.ratio",
    "name_pl": "Stosunek a do b",
    "category": "math",
    "tags": [
      "arithmetic"
    ],
    "forms": {
      "r": "a/b"
    },
    "variables": {
      "r": {
        "quantity": "value",
        "unit": "1"
      },
      "a": {
        "quantity": "value",
        "unit": "1"
      },
      "b": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "r",
        "input": {
          "a": 2,
          "b": 4
        },
        "expect": {
          "r": 0.5
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.calculus.derivative_forward_difference",
    "name_pl": "Pochodna (różnica w przód)",
    "category": "math",
    "tags": [
      "calculus",
      "numerical"
    ],
    "forms": {
      "df": "(f_x_h - f_x)/h"
    },
    "variables": {
      "df": {
        "quantity": "value",
        "unit": "1"
      },
      "f_x_h": {
        "quantity": "value",
        "unit": "1"
      },
      "f_x": {
        "quantity": "value",
        "unit": "1"
      },
      "h": {
        "quantity": "value",
        "unit": "1",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "df",
        "input": {
          "f_x": 9,
          "f_x_h": 16,
          "h": 1
        },
        "expect": {
          "df": 7
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.calculus.integral_trapezoid_one_interval",
    "name_pl": "Całka (metoda trapezów, 1 przedział)",
    "category": "math",
    "tags": [
      "calculus",
      "numerical"
    ],
    "forms": {
      "I": "(b-a)*(f_a+f_b)/2"
    },
    "variables": {
      "I": {
        "quantity": "value",
        "unit": "1"
      },
      "a": {
        "quantity": "value",
        "unit": "1"
      },
      "b": {
        "quantity": "value",
        "unit": "1"
      },
      "f_a": {
        "quantity": "value",
        "unit": "1"
      },
      "f_b": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "I",
        "input": {
          "a": 0,
          "b": 2,
          "f_a": 0,
          "f_b": 4
        },
        "expect": {
          "I": 4
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.powers.power_2",
    "name_pl": "Potęga: x^2",
    "category": "math",
    "tags": [
      "powers"
    ],
    "forms": {
      "y": "x^2",
      "x": "y^(1/2)"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": 2
        },
        "expect": {
          "y": 4
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.powers.power_3",
    "name_pl": "Potęga: x^3",
    "category": "math",
    "tags": [
      "powers"
    ],
    "forms": {
      "y": "x^3",
      "x": "y^(1/3)"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": 2
        },
        "expect": {
          "y": 8
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.powers.power_4",
    "name_pl": "Potęga: x^4",
    "category": "math",
    "tags": [
      "powers"
    ],
    "forms": {
      "y": "x^4",
      "x": "y^(1/4)"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": 2
        },
        "expect": {
          "y": 16
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.powers.power_5",
    "name_pl": "Potęga: x^5",
    "category": "math",
    "tags": [
      "powers"
    ],
    "forms": {
      "y": "x^5",
      "x": "y^(1/5)"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": 2
        },
        "expect": {
          "y": 32
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.powers.power_6",
    "name_pl": "Potęga: x^6",
    "category": "math",
    "tags": [
      "powers"
    ],
    "forms": {
      "y": "x^6",
      "x": "y^(1/6)"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": 2
        },
        "expect": {
          "y": 64
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.powers.power_7",
    "name_pl": "Potęga: x^7",
    "category": "math",
    "tags": [
      "powers"
    ],
    "forms": {
      "y": "x^7",
      "x": "y^(1/7)"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": 2
        },
        "expect": {
          "y": 128
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.powers.power_8",
    "name_pl": "Potęga: x^8",
    "category": "math",
    "tags": [
      "powers"
    ],
    "forms": {
      "y": "x^8",
      "x": "y^(1/8)"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": 2
        },
        "expect": {
          "y": 256
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.powers.power_9",
    "name_pl": "Potęga: x^9",
    "category": "math",
    "tags": [
      "powers"
    ],
    "forms": {
      "y": "x^9",
      "x": "y^(1/9)"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": 2
        },
        "expect": {
          "y": 512
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.powers.power_10",
    "name_pl": "Potęga: x^10",
    "category": "math",
    "tags": [
      "powers"
    ],
    "forms": {
      "y": "x^10",
      "x": "y^(1/10)"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": 2
        },
        "expect": {
          "y": 1024
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.powers.power_11",
    "name_pl": "Potęga: x^11",
    "category": "math",
    "tags": [
      "powers"
    ],
    "forms": {
      "y": "x^11",
      "x": "y^(1/11)"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": 2
        },
        "expect": {
          "y": 2048
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.powers.power_12",
    "name_pl": "Potęga: x^12",
    "category": "math",
    "tags": [
      "powers"
    ],
    "forms": {
      "y": "x^12",
      "x": "y^(1/12)"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": 2
        },
        "expect": {
          "y": 4096
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.powers.power_13",
    "name_pl": "Potęga: x^13",
    "category": "math",
    "tags": [
      "powers"
    ],
    "forms": {
      "y": "x^13",
      "x": "y^(1/13)"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": 2
        },
        "expect": {
          "y": 8192
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.powers.power_14",
    "name_pl": "Potęga: x^14",
    "category": "math",
    "tags": [
      "powers"
    ],
    "forms": {
      "y": "x^14",
      "x": "y^(1/14)"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": 2
        },
        "expect": {
          "y": 16384
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.powers.power_15",
    "name_pl": "Potęga: x^15",
    "category": "math",
    "tags": [
      "powers"
    ],
    "forms": {
      "y": "x^15",
      "x": "y^(1/15)"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": 2
        },
        "expect": {
          "y": 32768
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.powers.power_16",
    "name_pl": "Potęga: x^16",
    "category": "math",
    "tags": [
      "powers"
    ],
    "forms": {
      "y": "x^16",
      "x": "y^(1/16)"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": 2
        },
        "expect": {
          "y": 65536
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.powers.power_17",
    "name_pl": "Potęga: x^17",
    "category": "math",
    "tags": [
      "powers"
    ],
    "forms": {
      "y": "x^17",
      "x": "y^(1/17)"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": 2
        },
        "expect": {
          "y": 131072
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.powers.power_18",
    "name_pl": "Potęga: x^18",
    "category": "math",
    "tags": [
      "powers"
    ],
    "forms": {
      "y": "x^18",
      "x": "y^(1/18)"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": 2
        },
        "expect": {
          "y": 262144
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.powers.power_19",
    "name_pl": "Potęga: x^19",
    "category": "math",
    "tags": [
      "powers"
    ],
    "forms": {
      "y": "x^19",
      "x": "y^(1/19)"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": 2
        },
        "expect": {
          "y": 524288
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.powers.power_20",
    "name_pl": "Potęga: x^20",
    "category": "math",
    "tags": [
      "powers"
    ],
    "forms": {
      "y": "x^20",
      "x": "y^(1/20)"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": 2
        },
        "expect": {
          "y": 1048576
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.logs.log_base_10",
    "name_pl": "Logarytm o podstawie 10",
    "category": "math",
    "tags": [
      "logarithms"
    ],
    "forms": {
      "y": "ln(x)/ln(10)"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": 1000
        },
        "expect": {
          "y": 3
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.logs.log_base_2",
    "name_pl": "Logarytm o podstawie 2",
    "category": "math",
    "tags": [
      "logarithms"
    ],
    "forms": {
      "y": "ln(x)/ln(2)"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": 8
        },
        "expect": {
          "y": 3
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.linear_algebra.det2x2",
    "name_pl": "Wyznacznik macierzy 2x2",
    "category": "math",
    "tags": [
      "linear_algebra",
      "matrix"
    ],
    "forms": {
      "det": "a*d - b*c"
    },
    "variables": {
      "det": {
        "quantity": "value",
        "unit": "1"
      },
      "a": {
        "quantity": "value",
        "unit": "1"
      },
      "b": {
        "quantity": "value",
        "unit": "1"
      },
      "c": {
        "quantity": "value",
        "unit": "1"
      },
      "d": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "det",
        "input": {
          "a": 1,
          "b": 2,
          "c": 3,
          "d": 4
        },
        "expect": {
          "det": -2
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.linear_algebra.solve2x2_x",
    "name_pl": "Rozwiązanie układu 2x2 (x)",
    "category": "math",
    "tags": [
      "linear_algebra",
      "system"
    ],
    "forms": {
      "x": "(e*d - b*f)/(a*d - b*c)"
    },
    "variables": {
      "x": {
        "quantity": "value",
        "unit": "1"
      },
      "a": {
        "quantity": "value",
        "unit": "1"
      },
      "b": {
        "quantity": "value",
        "unit": "1"
      },
      "c": {
        "quantity": "value",
        "unit": "1"
      },
      "d": {
        "quantity": "value",
        "unit": "1"
      },
      "e": {
        "quantity": "value",
        "unit": "1"
      },
      "f": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "x",
        "input": {
          "a": 1,
          "b": 1,
          "c": 1,
          "d": -1,
          "e": 4,
          "f": 2
        },
        "expect": {
          "x": 3
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.linear_algebra.solve2x2_y",
    "name_pl": "Rozwiązanie układu 2x2 (y)",
    "category": "math",
    "tags": [
      "linear_algebra",
      "system"
    ],
    "forms": {
      "y": "(a*f - e*c)/(a*d - b*c)"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "a": {
        "quantity": "value",
        "unit": "1"
      },
      "b": {
        "quantity": "value",
        "unit": "1"
      },
      "c": {
        "quantity": "value",
        "unit": "1"
      },
      "d": {
        "quantity": "value",
        "unit": "1"
      },
      "e": {
        "quantity": "value",
        "unit": "1"
      },
      "f": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "a": 1,
          "b": 1,
          "c": 1,
          "d": -1,
          "e": 4,
          "f": 2
        },
        "expect": {
          "y": 1
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry3d.distance_points",
    "name_pl": "Odległość między punktami (3D)",
    "category": "math",
    "tags": [
      "geometry",
      "distance",
      "3d"
    ],
    "forms": {
      "d": "sqrt((x2-x1)^2 + (y2-y1)^2 + (z2-z1)^2)"
    },
    "variables": {
      "d": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "x1": {
        "quantity": "length",
        "unit": "m"
      },
      "y1": {
        "quantity": "length",
        "unit": "m"
      },
      "z1": {
        "quantity": "length",
        "unit": "m"
      },
      "x2": {
        "quantity": "length",
        "unit": "m"
      },
      "y2": {
        "quantity": "length",
        "unit": "m"
      },
      "z2": {
        "quantity": "length",
        "unit": "m"
      }
    },
    "tests": [
      {
        "solve": "d",
        "input": {
          "x1": 0,
          "y1": 0,
          "z1": 0,
          "x2": 1,
          "y2": 2,
          "z2": 2
        },
        "expect": {
          "d": 3
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry3d.cone_volume",
    "name_pl": "Objętość stożka",
    "category": "math",
    "tags": [
      "geometry",
      "3d"
    ],
    "forms": {
      "V": "(1/3)*pi*r^2*h"
    },
    "variables": {
      "V": {
        "quantity": "volume",
        "unit": "m^3",
        "min": 0.0
      },
      "r": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "h": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "pi": {
        "quantity": "constant",
        "unit": "1",
        "const": true,
        "value": 3.141592653589793
      }
    },
    "tests": [
      {
        "solve": "V",
        "input": {
          "r": 3,
          "h": 4,
          "pi": 3.141592653589793
        },
        "expect": {
          "V": 37.69911184307752
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry3d.frustum_volume",
    "name_pl": "Objętość ściętego stożka",
    "category": "math",
    "tags": [
      "geometry",
      "3d"
    ],
    "forms": {
      "V": "(1/3)*pi*h*(r1^2 + r1*r2 + r2^2)"
    },
    "variables": {
      "V": {
        "quantity": "volume",
        "unit": "m^3",
        "min": 0.0
      },
      "h": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "r1": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "r2": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "pi": {
        "quantity": "constant",
        "unit": "1",
        "const": true,
        "value": 3.141592653589793
      }
    },
    "tests": [
      {
        "solve": "V",
        "input": {
          "h": 3,
          "r1": 2,
          "r2": 1,
          "pi": 3.141592653589793
        },
        "expect": {
          "V": 21.991148575128552
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry3d.torus_volume",
    "name_pl": "Objętość torusa (opona)",
    "category": "math",
    "tags": [
      "geometry",
      "3d"
    ],
    "forms": {
      "V": "2*pi^2*R*r^2"
    },
    "variables": {
      "V": {
        "quantity": "volume",
        "unit": "m^3",
        "min": 0.0
      },
      "R": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "r": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "pi": {
        "quantity": "constant",
        "unit": "1",
        "const": true,
        "value": 3.141592653589793
      }
    },
    "tests": [
      {
        "solve": "V",
        "input": {
          "R": 3,
          "r": 1,
          "pi": 3.141592653589793
        },
        "expect": {
          "V": 59.21762640653615
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.statistics.weighted_mean2",
    "name_pl": "Średnia ważona (2 wartości)",
    "category": "math",
    "tags": [
      "statistics"
    ],
    "forms": {
      "mu": "(w1*x1 + w2*x2)/(w1+w2)"
    },
    "variables": {
      "mu": {
        "quantity": "value",
        "unit": "1"
      },
      "w1": {
        "quantity": "weight",
        "unit": "1",
        "min": 0.0
      },
      "w2": {
        "quantity": "weight",
        "unit": "1",
        "min": 0.0
      },
      "x1": {
        "quantity": "value",
        "unit": "1"
      },
      "x2": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "mu",
        "input": {
          "w1": 1,
          "w2": 3,
          "x1": 10,
          "x2": 20
        },
        "expect": {
          "mu": 17.5
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.statistics.harmonic_mean2",
    "name_pl": "Średnia harmoniczna (2 wartości)",
    "category": "math",
    "tags": [
      "statistics"
    ],
    "forms": {
      "H": "2/(1/x1 + 1/x2)"
    },
    "variables": {
      "H": {
        "quantity": "value",
        "unit": "1"
      },
      "x1": {
        "quantity": "value",
        "unit": "1"
      },
      "x2": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "H",
        "input": {
          "x1": 2,
          "x2": 4
        },
        "expect": {
          "H": 2.6666666666666665
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.statistics.z_score",
    "name_pl": "Standaryzacja: z-score",
    "category": "math",
    "tags": [
      "statistics"
    ],
    "forms": {
      "z": "(x - mu)/sd"
    },
    "variables": {
      "z": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      },
      "mu": {
        "quantity": "value",
        "unit": "1"
      },
      "sd": {
        "quantity": "value",
        "unit": "1",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "z",
        "input": {
          "x": 110,
          "mu": 100,
          "sd": 10
        },
        "expect": {
          "z": 1
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.series.geometric_sum",
    "name_pl": "Suma n wyrazów ciągu geometrycznego",
    "category": "math",
    "tags": [
      "series",
      "geometric"
    ],
    "forms": {
      "S": "a1*(1-q^n)/(1-q)"
    },
    "variables": {
      "S": {
        "quantity": "value",
        "unit": "1"
      },
      "a1": {
        "quantity": "value",
        "unit": "1"
      },
      "q": {
        "quantity": "value",
        "unit": "1"
      },
      "n": {
        "quantity": "count",
        "unit": "1",
        "min": 1.0
      }
    },
    "tests": [
      {
        "solve": "S",
        "input": {
          "a1": 1,
          "q": 2,
          "n": 4
        },
        "expect": {
          "S": 15
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.exponential.growth",
    "name_pl": "Wzrost wykładniczy",
    "category": "math",
    "tags": [
      "exponential"
    ],
    "forms": {
      "y": "y0*exp(k*t)",
      "k": "ln(y/y0)/t",
      "t": "ln(y/y0)/k"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "y0": {
        "quantity": "value",
        "unit": "1",
        "min": 0.0
      },
      "k": {
        "quantity": "rate",
        "unit": "1"
      },
      "t": {
        "quantity": "time",
        "unit": "1",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "y0": 100,
          "k": 0.0,
          "t": 10
        },
        "expect": {
          "y": 100
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.complex.magnitude",
    "name_pl": "Moduł liczby zespolonej",
    "category": "math",
    "tags": [
      "complex"
    ],
    "forms": {
      "r": "sqrt(a^2 + b^2)"
    },
    "variables": {
      "r": {
        "quantity": "value",
        "unit": "1",
        "min": 0.0
      },
      "a": {
        "quantity": "value",
        "unit": "1"
      },
      "b": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "r",
        "input": {
          "a": 3,
          "b": 4
        },
        "expect": {
          "r": 5
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.complex.argument",
    "name_pl": "Argument liczby zespolonej (atan2)",
    "category": "math",
    "tags": [
      "complex",
      "trigonometry"
    ],
    "forms": {
      "theta": "atan2(b,a)"
    },
    "variables": {
      "theta": {
        "quantity": "angle",
        "unit": "rad"
      },
      "a": {
        "quantity": "value",
        "unit": "1"
      },
      "b": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "theta",
        "input": {
          "a": 1,
          "b": 1
        },
        "expect": {
          "theta": 0.7853981633974483
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.trigonometry.asin",
    "name_pl": "arcsin(x)",
    "category": "math",
    "tags": [
      "trigonometry"
    ],
    "forms": {
      "y": "asin(x)"
    },
    "variables": {
      "y": {
        "quantity": "angle",
        "unit": "rad"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": 1
        },
        "expect": {
          "y": 1.5707963267948966
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.trigonometry.acos",
    "name_pl": "arccos(x)",
    "category": "math",
    "tags": [
      "trigonometry"
    ],
    "forms": {
      "y": "acos(x)"
    },
    "variables": {
      "y": {
        "quantity": "angle",
        "unit": "rad"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": -1
        },
        "expect": {
          "y": 3.141592653589793
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.trigonometry.atan",
    "name_pl": "arctan(x)",
    "category": "math",
    "tags": [
      "trigonometry"
    ],
    "forms": {
      "y": "atan(x)"
    },
    "variables": {
      "y": {
        "quantity": "angle",
        "unit": "rad"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": 1
        },
        "expect": {
          "y": 0.7853981633974483
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.analytic.line_intercept_from_point_slope",
    "name_pl": "Wyraz wolny b z punktu i nachylenia (y=ax+b)",
    "category": "math",
    "tags": [
      "analytic",
      "algebra"
    ],
    "forms": {
      "b": "y - a*x"
    },
    "variables": {
      "b": {
        "quantity": "value",
        "unit": "1"
      },
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "a": {
        "quantity": "slope",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "b",
        "input": {
          "a": 2,
          "x": 3,
          "y": 7
        },
        "expect": {
          "b": 1
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.circle_chord_length",
    "name_pl": "Długość cięciwy (promień i kąt środkowy)",
    "category": "math",
    "tags": [
      "geometry",
      "circle"
    ],
    "forms": {
      "c": "2*r*sin(theta/2)"
    },
    "variables": {
      "c": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "r": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "theta": {
        "quantity": "angle",
        "unit": "rad"
      }
    },
    "tests": [
      {
        "solve": "c",
        "input": {
          "r": 1,
          "theta": 3.141592653589793
        },
        "expect": {
          "c": 2.0
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.geometry2d.circle_sagitta",
    "name_pl": "Strzałka łuku (sagitta)",
    "category": "math",
    "tags": [
      "geometry",
      "circle"
    ],
    "forms": {
      "s": "r - sqrt(r^2 - (c/2)^2)"
    },
    "variables": {
      "s": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "r": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "c": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "s",
        "input": {
          "r": 5,
          "c": 6
        },
        "expect": {
          "s": 1.0
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.arithmetic.abs",
    "name_pl": "Wartość bezwzględna",
    "category": "math",
    "tags": [
      "arithmetic"
    ],
    "forms": {
      "y": "abs(x)"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "x": -5
        },
        "expect": {
          "y": 5
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.polynomials.horner_deg1",
    "name_pl": "Wielomian stopnia 1 (schemat Hornera – forma ogólna)",
    "category": "math",
    "tags": [
      "polynomials"
    ],
    "forms": {
      "y": "a0 + a1*x"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "a0": {
        "quantity": "value",
        "unit": "1"
      },
      "a1": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "a0": 1,
          "a1": 2,
          "x": 3
        },
        "expect": {
          "y": 7
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.polynomials.horner_deg2",
    "name_pl": "Wielomian stopnia 2 (schemat Hornera – forma ogólna)",
    "category": "math",
    "tags": [
      "polynomials"
    ],
    "forms": {
      "y": "a0 + a1*x"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "a0": {
        "quantity": "value",
        "unit": "1"
      },
      "a1": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "a0": 1,
          "a1": 2,
          "x": 3
        },
        "expect": {
          "y": 7
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.polynomials.horner_deg3",
    "name_pl": "Wielomian stopnia 3 (schemat Hornera – forma ogólna)",
    "category": "math",
    "tags": [
      "polynomials"
    ],
    "forms": {
      "y": "a0 + a1*x"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "a0": {
        "quantity": "value",
        "unit": "1"
      },
      "a1": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "a0": 1,
          "a1": 2,
          "x": 3
        },
        "expect": {
          "y": 7
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.polynomials.horner_deg4",
    "name_pl": "Wielomian stopnia 4 (schemat Hornera – forma ogólna)",
    "category": "math",
    "tags": [
      "polynomials"
    ],
    "forms": {
      "y": "a0 + a1*x"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "a0": {
        "quantity": "value",
        "unit": "1"
      },
      "a1": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "a0": 1,
          "a1": 2,
          "x": 3
        },
        "expect": {
          "y": 7
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.polynomials.horner_deg5",
    "name_pl": "Wielomian stopnia 5 (schemat Hornera – forma ogólna)",
    "category": "math",
    "tags": [
      "polynomials"
    ],
    "forms": {
      "y": "a0 + a1*x"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "a0": {
        "quantity": "value",
        "unit": "1"
      },
      "a1": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "a0": 1,
          "a1": 2,
          "x": 3
        },
        "expect": {
          "y": 7
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.polynomials.horner_deg6",
    "name_pl": "Wielomian stopnia 6 (schemat Hornera – forma ogólna)",
    "category": "math",
    "tags": [
      "polynomials"
    ],
    "forms": {
      "y": "a0 + a1*x"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "a0": {
        "quantity": "value",
        "unit": "1"
      },
      "a1": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "a0": 1,
          "a1": 2,
          "x": 3
        },
        "expect": {
          "y": 7
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.polynomials.horner_deg7",
    "name_pl": "Wielomian stopnia 7 (schemat Hornera – forma ogólna)",
    "category": "math",
    "tags": [
      "polynomials"
    ],
    "forms": {
      "y": "a0 + a1*x"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "a0": {
        "quantity": "value",
        "unit": "1"
      },
      "a1": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "a0": 1,
          "a1": 2,
          "x": 3
        },
        "expect": {
          "y": 7
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.polynomials.horner_deg8",
    "name_pl": "Wielomian stopnia 8 (schemat Hornera – forma ogólna)",
    "category": "math",
    "tags": [
      "polynomials"
    ],
    "forms": {
      "y": "a0 + a1*x"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "a0": {
        "quantity": "value",
        "unit": "1"
      },
      "a1": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "a0": 1,
          "a1": 2,
          "x": 3
        },
        "expect": {
          "y": 7
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.polynomials.horner_deg9",
    "name_pl": "Wielomian stopnia 9 (schemat Hornera – forma ogólna)",
    "category": "math",
    "tags": [
      "polynomials"
    ],
    "forms": {
      "y": "a0 + a1*x"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "a0": {
        "quantity": "value",
        "unit": "1"
      },
      "a1": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "a0": 1,
          "a1": 2,
          "x": 3
        },
        "expect": {
          "y": 7
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.polynomials.horner_deg10",
    "name_pl": "Wielomian stopnia 10 (schemat Hornera – forma ogólna)",
    "category": "math",
    "tags": [
      "polynomials"
    ],
    "forms": {
      "y": "a0 + a1*x"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "a0": {
        "quantity": "value",
        "unit": "1"
      },
      "a1": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "a0": 1,
          "a1": 2,
          "x": 3
        },
        "expect": {
          "y": 7
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.polynomials.horner_deg11",
    "name_pl": "Wielomian stopnia 11 (schemat Hornera – forma ogólna)",
    "category": "math",
    "tags": [
      "polynomials"
    ],
    "forms": {
      "y": "a0 + a1*x"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "a0": {
        "quantity": "value",
        "unit": "1"
      },
      "a1": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "a0": 1,
          "a1": 2,
          "x": 3
        },
        "expect": {
          "y": 7
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.polynomials.horner_deg12",
    "name_pl": "Wielomian stopnia 12 (schemat Hornera – forma ogólna)",
    "category": "math",
    "tags": [
      "polynomials"
    ],
    "forms": {
      "y": "a0 + a1*x"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "a0": {
        "quantity": "value",
        "unit": "1"
      },
      "a1": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "a0": 1,
          "a1": 2,
          "x": 3
        },
        "expect": {
          "y": 7
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.polynomials.horner_deg13",
    "name_pl": "Wielomian stopnia 13 (schemat Hornera – forma ogólna)",
    "category": "math",
    "tags": [
      "polynomials"
    ],
    "forms": {
      "y": "a0 + a1*x"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "a0": {
        "quantity": "value",
        "unit": "1"
      },
      "a1": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "a0": 1,
          "a1": 2,
          "x": 3
        },
        "expect": {
          "y": 7
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.polynomials.horner_deg14",
    "name_pl": "Wielomian stopnia 14 (schemat Hornera – forma ogólna)",
    "category": "math",
    "tags": [
      "polynomials"
    ],
    "forms": {
      "y": "a0 + a1*x"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "a0": {
        "quantity": "value",
        "unit": "1"
      },
      "a1": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "a0": 1,
          "a1": 2,
          "x": 3
        },
        "expect": {
          "y": 7
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "math.polynomials.horner_deg15",
    "name_pl": "Wielomian stopnia 15 (schemat Hornera – forma ogólna)",
    "category": "math",
    "tags": [
      "polynomials"
    ],
    "forms": {
      "y": "a0 + a1*x"
    },
    "variables": {
      "y": {
        "quantity": "value",
        "unit": "1"
      },
      "a0": {
        "quantity": "value",
        "unit": "1"
      },
      "a1": {
        "quantity": "value",
        "unit": "1"
      },
      "x": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "y",
        "input": {
          "a0": 1,
          "a1": 2,
          "x": 3
        },
        "expect": {
          "y": 7
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "nature.health.bmi",
    "name_pl": "BMI: masa / wzrost^2",
    "category": "nature",
    "tags": [
      "health"
    ],
    "forms": {
      "bmi": "m/(h^2)"
    },
    "variables": {
      "bmi": {
        "quantity": "value",
        "unit": "1"
      },
      "m": {
        "quantity": "mass",
        "unit": "kg",
        "min": 0.0
      },
      "h": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "bmi",
        "input": {
          "m": 80,
          "h": 1.8
        },
        "expect": {
          "bmi": 24.691358024691358
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "nature.health.bsa_mosteller",
    "name_pl": "Powierzchnia ciała BSA (Mosteller): sqrt(h_cm * m_kg / 3600)",
    "category": "nature",
    "tags": [
      "health"
    ],
    "forms": {
      "bsa": "sqrt(h_cm*m_kg/3600)"
    },
    "variables": {
      "bsa": {
        "quantity": "value",
        "unit": "1"
      },
      "h_cm": {
        "quantity": "length",
        "unit": "cm",
        "min": 0.0
      },
      "m_kg": {
        "quantity": "mass",
        "unit": "kg",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "bsa",
        "input": {
          "h_cm": 180,
          "m_kg": 80
        },
        "expect": {
          "bsa": 2.0
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "nature.health.max_heart_rate",
    "name_pl": "Maks. tętno (przybliżenie): HRmax = 220 - wiek",
    "category": "nature",
    "tags": [
      "health"
    ],
    "forms": {
      "hrmax": "220-age"
    },
    "variables": {
      "hrmax": {
        "quantity": "value",
        "unit": "1"
      },
      "age": {
        "quantity": "years",
        "unit": "1",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "hrmax",
        "input": {
          "age": 40
        },
        "expect": {
          "hrmax": 180
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "nature.environment.dew_point_approx",
    "name_pl": "Punkt rosy (przybliżenie): Td = T - (100-RH)/5",
    "category": "nature",
    "tags": [
      "environment"
    ],
    "forms": {
      "Td": "T - (100-RH)/5"
    },
    "variables": {
      "Td": {
        "quantity": "temperature",
        "unit": "deg"
      },
      "T": {
        "quantity": "temperature",
        "unit": "deg"
      },
      "RH": {
        "quantity": "percent",
        "unit": "1",
        "min": 0.0,
        "max": 100.0
      }
    },
    "tests": [
      {
        "solve": "Td",
        "input": {
          "T": 20,
          "RH": 50
        },
        "expect": {
          "Td": 10
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "nature.environment.wind_chill_simple",
    "name_pl": "Odczuwalna temperatura (proste): Twc = T - 0.7*v",
    "category": "nature",
    "tags": [
      "environment"
    ],
    "forms": {
      "Twc": "T - 0.7*v"
    },
    "variables": {
      "Twc": {
        "quantity": "temperature",
        "unit": "deg"
      },
      "T": {
        "quantity": "temperature",
        "unit": "deg"
      },
      "v": {
        "quantity": "velocity",
        "unit": "m/s",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "Twc",
        "input": {
          "T": 0,
          "v": 5
        },
        "expect": {
          "Twc": -3.5
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "nature.chemistry.molarity",
    "name_pl": "Stężenie molowe: c = n/V",
    "category": "nature",
    "tags": [
      "chemistry"
    ],
    "forms": {
      "c": "n/V"
    },
    "variables": {
      "c": {
        "quantity": "value",
        "unit": "1",
        "min": 0.0
      },
      "n": {
        "quantity": "amount_of_substance",
        "unit": "mol",
        "min": 0.0
      },
      "V": {
        "quantity": "volume",
        "unit": "L",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "c",
        "input": {
          "n": 1,
          "V": 2
        },
        "expect": {
          "c": 0.5
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "nature.chemistry.dilution",
    "name_pl": "Rozcieńczenie: C1 V1 = C2 V2",
    "category": "nature",
    "tags": [
      "chemistry"
    ],
    "forms": {
      "C2": "C1*V1/V2"
    },
    "variables": {
      "C2": {
        "quantity": "value",
        "unit": "1"
      },
      "C1": {
        "quantity": "value",
        "unit": "1"
      },
      "V1": {
        "quantity": "volume",
        "unit": "L",
        "min": 0.0
      },
      "V2": {
        "quantity": "volume",
        "unit": "L",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "C2",
        "input": {
          "C1": 2,
          "V1": 1,
          "V2": 2
        },
        "expect": {
          "C2": 1
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "nature.environment.pressure_altitude_simple",
    "name_pl": "Ciśnienie na wysokości (proste): p = p0 - k*h",
    "category": "nature",
    "tags": [
      "environment"
    ],
    "forms": {
      "p": "p0 - k*h"
    },
    "variables": {
      "p": {
        "quantity": "pressure",
        "unit": "Pa"
      },
      "p0": {
        "quantity": "pressure",
        "unit": "Pa"
      },
      "k": {
        "quantity": "value",
        "unit": "1"
      },
      "h": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "p",
        "input": {
          "p0": 101325,
          "k": 12,
          "h": 100
        },
        "expect": {
          "p": 100125
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "nature.health.water_intake_simple",
    "name_pl": "Woda (przybliżenie): litry = m_kg * 0.035",
    "category": "nature",
    "tags": [
      "health"
    ],
    "forms": {
      "L": "m_kg*0.035"
    },
    "variables": {
      "L": {
        "quantity": "volume",
        "unit": "L",
        "min": 0.0
      },
      "m_kg": {
        "quantity": "mass",
        "unit": "kg",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "L",
        "input": {
          "m_kg": 80
        },
        "expect": {
          "L": 2.8
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "nature.astronomy.escape_velocity",
    "name_pl": "Prędkość ucieczki: v = sqrt(2 G M / r)",
    "category": "nature",
    "tags": [
      "astronomy"
    ],
    "forms": {
      "v": "sqrt(2*G*M/r)"
    },
    "variables": {
      "v": {
        "quantity": "velocity",
        "unit": "m/s"
      },
      "G": {
        "quantity": "constant",
        "unit": "1",
        "const": true,
        "value": 6.6743e-11
      },
      "M": {
        "quantity": "mass",
        "unit": "kg"
      },
      "r": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "v",
        "input": {
          "G": 6.6743e-11,
          "M": 5.972e+24,
          "r": 6371000.0
        },
        "expect": {
          "v": 11185.97789184991
        },
        "tolerance": 1e-06
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.constants_g",
    "name_pl": "Przyspieszenie ziemskie g",
    "category": "physics",
    "tags": [
      "constants"
    ],
    "forms": {
      "g": "g"
    },
    "variables": {
      "g": {
        "quantity": "acceleration",
        "unit": "m/s^2",
        "const": true,
        "value": 9.80665
      }
    },
    "tests": [
      {
        "solve": "g",
        "input": {},
        "expect": {
          "g": 9.80665
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.constants_G",
    "name_pl": "Stała grawitacji G",
    "category": "physics",
    "tags": [
      "constants"
    ],
    "forms": {
      "G": "G"
    },
    "variables": {
      "G": {
        "quantity": "constant",
        "unit": "1",
        "const": true,
        "value": 6.6743e-11
      }
    },
    "tests": [
      {
        "solve": "G",
        "input": {},
        "expect": {
          "G": 6.6743e-11
        },
        "tolerance": 1e-20
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.kinematics.v",
    "name_pl": "Prędkość: v = s/t",
    "category": "physics",
    "tags": [
      "kinematics"
    ],
    "forms": {
      "v": "s/t",
      "s": "v*t",
      "t": "s/v"
    },
    "variables": {
      "v": {
        "quantity": "velocity",
        "unit": "m/s"
      },
      "s": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "t": {
        "quantity": "time",
        "unit": "s",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "v",
        "input": {
          "s": 100,
          "t": 20
        },
        "expect": {
          "v": 5
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.kinematics.acceleration",
    "name_pl": "Przyspieszenie: a = (v - v0)/t",
    "category": "physics",
    "tags": [
      "kinematics"
    ],
    "forms": {
      "a": "(v - v0)/t",
      "v": "v0 + a*t",
      "v0": "v - a*t"
    },
    "variables": {
      "a": {
        "quantity": "acceleration",
        "unit": "m/s^2"
      },
      "v": {
        "quantity": "velocity",
        "unit": "m/s"
      },
      "v0": {
        "quantity": "velocity",
        "unit": "m/s"
      },
      "t": {
        "quantity": "time",
        "unit": "s",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "a",
        "input": {
          "v": 10,
          "v0": 0,
          "t": 2
        },
        "expect": {
          "a": 5
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.kinematics.displacement_constant_a",
    "name_pl": "Droga przy stałym a: s = v0 t + 1/2 a t^2",
    "category": "physics",
    "tags": [
      "kinematics"
    ],
    "forms": {
      "s": "v0*t + 0.5*a*t^2"
    },
    "variables": {
      "s": {
        "quantity": "length",
        "unit": "m"
      },
      "v0": {
        "quantity": "velocity",
        "unit": "m/s"
      },
      "a": {
        "quantity": "acceleration",
        "unit": "m/s^2"
      },
      "t": {
        "quantity": "time",
        "unit": "s",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "s",
        "input": {
          "v0": 0,
          "a": 2,
          "t": 3
        },
        "expect": {
          "s": 9
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.kinematics.v2_relation",
    "name_pl": "Zależność: v^2 = v0^2 + 2 a s",
    "category": "physics",
    "tags": [
      "kinematics"
    ],
    "forms": {
      "v": "sqrt(v0^2 + 2*a*s)",
      "s": "(v^2 - v0^2)/(2*a)"
    },
    "variables": {
      "v": {
        "quantity": "velocity",
        "unit": "m/s"
      },
      "v0": {
        "quantity": "velocity",
        "unit": "m/s"
      },
      "a": {
        "quantity": "acceleration",
        "unit": "m/s^2"
      },
      "s": {
        "quantity": "length",
        "unit": "m"
      }
    },
    "tests": [
      {
        "solve": "v",
        "input": {
          "v0": 0,
          "a": 2,
          "s": 8
        },
        "expect": {
          "v": 5.656854249492381
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.dynamics.newton2",
    "name_pl": "II zasada Newtona: F = m a",
    "category": "physics",
    "tags": [
      "dynamics"
    ],
    "forms": {
      "F": "m*a",
      "m": "F/a",
      "a": "F/m"
    },
    "variables": {
      "F": {
        "quantity": "force",
        "unit": "N"
      },
      "m": {
        "quantity": "mass",
        "unit": "kg",
        "min": 0.0
      },
      "a": {
        "quantity": "acceleration",
        "unit": "m/s^2"
      }
    },
    "tests": [
      {
        "solve": "F",
        "input": {
          "m": 10,
          "a": 2
        },
        "expect": {
          "F": 20
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.dynamics.momentum",
    "name_pl": "Pęd: p = m v",
    "category": "physics",
    "tags": [
      "dynamics"
    ],
    "forms": {
      "p": "m*v",
      "m": "p/v",
      "v": "p/m"
    },
    "variables": {
      "p": {
        "quantity": "momentum",
        "unit": "1"
      },
      "m": {
        "quantity": "mass",
        "unit": "kg",
        "min": 0.0
      },
      "v": {
        "quantity": "velocity",
        "unit": "m/s"
      }
    },
    "tests": [
      {
        "solve": "p",
        "input": {
          "m": 2,
          "v": 3
        },
        "expect": {
          "p": 6
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.dynamics.impulse",
    "name_pl": "Impuls: J = F t",
    "category": "physics",
    "tags": [
      "dynamics"
    ],
    "forms": {
      "J": "F*t",
      "F": "J/t",
      "t": "J/F"
    },
    "variables": {
      "J": {
        "quantity": "impulse",
        "unit": "1"
      },
      "F": {
        "quantity": "force",
        "unit": "N"
      },
      "t": {
        "quantity": "time",
        "unit": "s",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "J",
        "input": {
          "F": 10,
          "t": 3
        },
        "expect": {
          "J": 30
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.energy.work",
    "name_pl": "Praca: W = F d cos(theta)",
    "category": "physics",
    "tags": [
      "energy"
    ],
    "forms": {
      "W": "F*d*cos(theta)"
    },
    "variables": {
      "W": {
        "quantity": "energy",
        "unit": "J"
      },
      "F": {
        "quantity": "force",
        "unit": "N"
      },
      "d": {
        "quantity": "length",
        "unit": "m"
      },
      "theta": {
        "quantity": "angle",
        "unit": "rad"
      }
    },
    "tests": [
      {
        "solve": "W",
        "input": {
          "F": 10,
          "d": 2,
          "theta": 0
        },
        "expect": {
          "W": 20
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.energy.kinetic",
    "name_pl": "Energia kinetyczna: Ek = 1/2 m v^2",
    "category": "physics",
    "tags": [
      "energy"
    ],
    "forms": {
      "Ek": "0.5*m*v^2",
      "v": "sqrt(2*Ek/m)"
    },
    "variables": {
      "Ek": {
        "quantity": "energy",
        "unit": "J",
        "min": 0.0
      },
      "m": {
        "quantity": "mass",
        "unit": "kg",
        "min": 0.0
      },
      "v": {
        "quantity": "velocity",
        "unit": "m/s"
      }
    },
    "tests": [
      {
        "solve": "Ek",
        "input": {
          "m": 2,
          "v": 3
        },
        "expect": {
          "Ek": 9
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.energy.potential_gravity",
    "name_pl": "Energia potencjalna grawitacji: Ep = m g h",
    "category": "physics",
    "tags": [
      "energy",
      "gravity"
    ],
    "forms": {
      "Ep": "m*g*h"
    },
    "variables": {
      "Ep": {
        "quantity": "energy",
        "unit": "J"
      },
      "m": {
        "quantity": "mass",
        "unit": "kg",
        "min": 0.0
      },
      "g": {
        "quantity": "acceleration",
        "unit": "m/s^2",
        "const": true,
        "value": 9.80665
      },
      "h": {
        "quantity": "length",
        "unit": "m"
      }
    },
    "tests": [
      {
        "solve": "Ep",
        "input": {
          "m": 2,
          "g": 9.80665,
          "h": 5
        },
        "expect": {
          "Ep": 98.06649999999999
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.energy.power",
    "name_pl": "Moc: P = W/t",
    "category": "physics",
    "tags": [
      "energy"
    ],
    "forms": {
      "P": "W/t",
      "W": "P*t",
      "t": "W/P"
    },
    "variables": {
      "P": {
        "quantity": "power",
        "unit": "W"
      },
      "W": {
        "quantity": "energy",
        "unit": "J"
      },
      "t": {
        "quantity": "time",
        "unit": "s",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "W": 100,
          "t": 10
        },
        "expect": {
          "P": 10
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.springs.hooke",
    "name_pl": "Prawo Hooke'a: F = k x",
    "category": "physics",
    "tags": [
      "springs"
    ],
    "forms": {
      "F": "k*x",
      "k": "F/x",
      "x": "F/k"
    },
    "variables": {
      "F": {
        "quantity": "force",
        "unit": "N"
      },
      "k": {
        "quantity": "spring_constant",
        "unit": "1",
        "min": 0.0
      },
      "x": {
        "quantity": "length",
        "unit": "m"
      }
    },
    "tests": [
      {
        "solve": "F",
        "input": {
          "k": 100,
          "x": 0.1
        },
        "expect": {
          "F": 10
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.springs.energy",
    "name_pl": "Energia sprężyny: E = 1/2 k x^2",
    "category": "physics",
    "tags": [
      "springs",
      "energy"
    ],
    "forms": {
      "E": "0.5*k*x^2"
    },
    "variables": {
      "E": {
        "quantity": "energy",
        "unit": "J",
        "min": 0.0
      },
      "k": {
        "quantity": "spring_constant",
        "unit": "1",
        "min": 0.0
      },
      "x": {
        "quantity": "length",
        "unit": "m"
      }
    },
    "tests": [
      {
        "solve": "E",
        "input": {
          "k": 100,
          "x": 0.1
        },
        "expect": {
          "E": 0.5
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.circular.omega_from_f",
    "name_pl": "Prędkość kątowa: omega = 2 pi f",
    "category": "physics",
    "tags": [
      "circular",
      "waves"
    ],
    "forms": {
      "omega": "2*pi*f",
      "f": "omega/(2*pi)"
    },
    "variables": {
      "omega": {
        "quantity": "angular_velocity",
        "unit": "rad/s"
      },
      "f": {
        "quantity": "frequency",
        "unit": "Hz",
        "min": 0.0
      },
      "pi": {
        "quantity": "constant",
        "unit": "1",
        "const": true,
        "value": 3.141592653589793
      }
    },
    "tests": [
      {
        "solve": "omega",
        "input": {
          "f": 1,
          "pi": 3.141592653589793
        },
        "expect": {
          "omega": 6.283185307179586
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.circular.v_from_omega_r",
    "name_pl": "Prędkość liniowa: v = omega r",
    "category": "physics",
    "tags": [
      "circular"
    ],
    "forms": {
      "v": "omega*r"
    },
    "variables": {
      "v": {
        "quantity": "velocity",
        "unit": "m/s"
      },
      "omega": {
        "quantity": "angular_velocity",
        "unit": "rad/s"
      },
      "r": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "v",
        "input": {
          "omega": 2,
          "r": 3
        },
        "expect": {
          "v": 6
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.circular.centripetal_acc",
    "name_pl": "Przyspieszenie dośrodkowe: a = v^2 / r",
    "category": "physics",
    "tags": [
      "circular"
    ],
    "forms": {
      "a": "v^2/r"
    },
    "variables": {
      "a": {
        "quantity": "acceleration",
        "unit": "m/s^2"
      },
      "v": {
        "quantity": "velocity",
        "unit": "m/s"
      },
      "r": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "a",
        "input": {
          "v": 10,
          "r": 5
        },
        "expect": {
          "a": 20
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.waves.speed",
    "name_pl": "Prędkość fali: v = f lambda",
    "category": "physics",
    "tags": [
      "waves"
    ],
    "forms": {
      "v": "f*lam",
      "f": "v/lam",
      "lam": "v/f"
    },
    "variables": {
      "v": {
        "quantity": "velocity",
        "unit": "m/s"
      },
      "f": {
        "quantity": "frequency",
        "unit": "Hz",
        "min": 0.0
      },
      "lam": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "v",
        "input": {
          "f": 2,
          "lam": 3
        },
        "expect": {
          "v": 6
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.gravity.universal_gravitation",
    "name_pl": "Prawo powszechnego ciążenia",
    "category": "physics",
    "tags": [
      "gravity"
    ],
    "forms": {
      "F": "G*m1*m2/r^2"
    },
    "variables": {
      "F": {
        "quantity": "force",
        "unit": "N"
      },
      "G": {
        "quantity": "constant",
        "unit": "1",
        "const": true,
        "value": 6.6743e-11
      },
      "m1": {
        "quantity": "mass",
        "unit": "kg",
        "min": 0.0
      },
      "m2": {
        "quantity": "mass",
        "unit": "kg",
        "min": 0.0
      },
      "r": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "F",
        "input": {
          "G": 6.6743e-11,
          "m1": 1,
          "m2": 1,
          "r": 1
        },
        "expect": {
          "F": 6.6743e-11
        },
        "tolerance": 1e-20
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.fluids.pressure",
    "name_pl": "Ciśnienie: p = F/A",
    "category": "physics",
    "tags": [
      "fluids"
    ],
    "forms": {
      "p": "F/A"
    },
    "variables": {
      "p": {
        "quantity": "pressure",
        "unit": "Pa",
        "min": 0.0
      },
      "F": {
        "quantity": "force",
        "unit": "N"
      },
      "A": {
        "quantity": "area",
        "unit": "m^2",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "p",
        "input": {
          "F": 100,
          "A": 2
        },
        "expect": {
          "p": 50
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.fluids.density",
    "name_pl": "Gęstość: rho = m/V",
    "category": "physics",
    "tags": [
      "fluids"
    ],
    "forms": {
      "rho": "m/V"
    },
    "variables": {
      "rho": {
        "quantity": "density",
        "unit": "1",
        "min": 0.0
      },
      "m": {
        "quantity": "mass",
        "unit": "kg",
        "min": 0.0
      },
      "V": {
        "quantity": "volume",
        "unit": "m^3",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "rho",
        "input": {
          "m": 2,
          "V": 1
        },
        "expect": {
          "rho": 2
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.fluids.hydrostatic_pressure",
    "name_pl": "Ciśnienie hydrostatyczne: p = rho g h",
    "category": "physics",
    "tags": [
      "fluids"
    ],
    "forms": {
      "p": "rho*g*h"
    },
    "variables": {
      "p": {
        "quantity": "pressure",
        "unit": "Pa"
      },
      "rho": {
        "quantity": "density",
        "unit": "1",
        "min": 0.0
      },
      "g": {
        "quantity": "acceleration",
        "unit": "m/s^2",
        "const": true,
        "value": 9.80665
      },
      "h": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "p",
        "input": {
          "rho": 1000,
          "g": 9.80665,
          "h": 2
        },
        "expect": {
          "p": 19613.3
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.thermo.ideal_gas_pressure",
    "name_pl": "Gaz doskonały: p = n R T / V",
    "category": "physics",
    "tags": [
      "thermodynamics"
    ],
    "forms": {
      "p": "n*R*T/V"
    },
    "variables": {
      "p": {
        "quantity": "pressure",
        "unit": "Pa"
      },
      "n": {
        "quantity": "amount_of_substance",
        "unit": "mol",
        "min": 0.0
      },
      "R": {
        "quantity": "gas_constant",
        "unit": "J/(mol*K)",
        "const": true,
        "value": 8.314462618
      },
      "T": {
        "quantity": "temperature",
        "unit": "K",
        "min": 0.0
      },
      "V": {
        "quantity": "volume",
        "unit": "m^3",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "p",
        "input": {
          "n": 1,
          "R": 8.314462618,
          "T": 300,
          "V": 0.01
        },
        "expect": {
          "p": 249433.87854
        },
        "tolerance": 1e-06
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.thermo.heat",
    "name_pl": "Ciepło: Q = m c dT",
    "category": "physics",
    "tags": [
      "thermodynamics"
    ],
    "forms": {
      "Q": "m*c*dT"
    },
    "variables": {
      "Q": {
        "quantity": "energy",
        "unit": "J"
      },
      "m": {
        "quantity": "mass",
        "unit": "kg",
        "min": 0.0
      },
      "c": {
        "quantity": "specific_heat",
        "unit": "1",
        "min": 0.0
      },
      "dT": {
        "quantity": "temperature_diff",
        "unit": "K"
      }
    },
    "tests": [
      {
        "solve": "Q",
        "input": {
          "m": 2,
          "c": 1000,
          "dT": 10
        },
        "expect": {
          "Q": 20000
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.optics.lens",
    "name_pl": "Równanie soczewki: 1/f = 1/do + 1/di",
    "category": "physics",
    "tags": [
      "optics"
    ],
    "forms": {
      "f": "1/(1/do + 1/di)",
      "di": "1/(1/f - 1/do)"
    },
    "variables": {
      "f": {
        "quantity": "length",
        "unit": "m"
      },
      "do": {
        "quantity": "length",
        "unit": "m"
      },
      "di": {
        "quantity": "length",
        "unit": "m"
      }
    },
    "tests": [
      {
        "solve": "f",
        "input": {
          "do": 0.3,
          "di": 0.6
        },
        "expect": {
          "f": 0.2
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.optics.snell",
    "name_pl": "Prawo Snelliusa: n1 sin(t1) = n2 sin(t2)",
    "category": "physics",
    "tags": [
      "optics"
    ],
    "forms": {
      "t2": "asin(n1*sin(t1)/n2)"
    },
    "variables": {
      "t2": {
        "quantity": "angle",
        "unit": "rad"
      },
      "n1": {
        "quantity": "value",
        "unit": "1",
        "min": 0.0
      },
      "n2": {
        "quantity": "value",
        "unit": "1",
        "min": 0.0
      },
      "t1": {
        "quantity": "angle",
        "unit": "rad"
      }
    },
    "tests": [
      {
        "solve": "t2",
        "input": {
          "n1": 1,
          "n2": 1.5,
          "t1": 0.5235987755982988
        },
        "expect": {
          "t2": 0.3398369094541219
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.utility.avg_velocity",
    "name_pl": "Średnia prędkość: v_avg = (v0+v)/2",
    "category": "physics",
    "tags": [
      "utility"
    ],
    "forms": {
      "vavg": "(v0+v)/2"
    },
    "variables": {
      "vavg": {
        "quantity": "velocity",
        "unit": "m/s"
      },
      "v0": {
        "quantity": "velocity",
        "unit": "m/s"
      },
      "v": {
        "quantity": "velocity",
        "unit": "m/s"
      }
    },
    "tests": [
      {
        "solve": "vavg",
        "input": {
          "v0": 2,
          "v": 6
        },
        "expect": {
          "vavg": 4
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.utility.freefall_time",
    "name_pl": "Czas spadania: t = sqrt(2h/g)",
    "category": "physics",
    "tags": [
      "utility"
    ],
    "forms": {
      "t": "sqrt(2*h/g)"
    },
    "variables": {
      "t": {
        "quantity": "time",
        "unit": "s"
      },
      "h": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      },
      "g": {
        "quantity": "acceleration",
        "unit": "m/s^2",
        "const": true,
        "value": 9.80665
      }
    },
    "tests": [
      {
        "solve": "t",
        "input": {
          "h": 4,
          "g": 9.80665
        },
        "expect": {
          "t": 0.9032015115035751
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.utility.freefall_speed",
    "name_pl": "Prędkość spadania: v = sqrt(2gh)",
    "category": "physics",
    "tags": [
      "utility"
    ],
    "forms": {
      "v": "sqrt(2*g*h)"
    },
    "variables": {
      "v": {
        "quantity": "velocity",
        "unit": "m/s"
      },
      "g": {
        "quantity": "acceleration",
        "unit": "m/s^2",
        "const": true,
        "value": 9.80665
      },
      "h": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "v",
        "input": {
          "g": 9.80665,
          "h": 5
        },
        "expect": {
          "v": 9.90285312422637
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.rotation.torque",
    "name_pl": "Moment siły: tau = r F sin(theta)",
    "category": "physics",
    "tags": [
      "rotation"
    ],
    "forms": {
      "tau": "r*F*sin(theta)"
    },
    "variables": {
      "tau": {
        "quantity": "torque",
        "unit": "1"
      },
      "r": {
        "quantity": "length",
        "unit": "m"
      },
      "F": {
        "quantity": "force",
        "unit": "N"
      },
      "theta": {
        "quantity": "angle",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "tau",
        "input": {
          "r": 2,
          "F": 10,
          "theta": 1.5707963267948966
        },
        "expect": {
          "tau": 20
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.rotation.angular_momentum",
    "name_pl": "Moment pędu: L = I omega",
    "category": "physics",
    "tags": [
      "rotation"
    ],
    "forms": {
      "L": "I*omega"
    },
    "variables": {
      "L": {
        "quantity": "angular_momentum",
        "unit": "1"
      },
      "I": {
        "quantity": "moment_of_inertia",
        "unit": "1"
      },
      "omega": {
        "quantity": "angular_velocity",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "L",
        "input": {
          "I": 2,
          "omega": 3
        },
        "expect": {
          "L": 6
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.rotation.rot_kinetic_energy",
    "name_pl": "Energia kinetyczna obrotu: E = 1/2 I omega^2",
    "category": "physics",
    "tags": [
      "rotation"
    ],
    "forms": {
      "E": "0.5*I*omega^2"
    },
    "variables": {
      "E": {
        "quantity": "energy",
        "unit": "J"
      },
      "I": {
        "quantity": "moment_of_inertia",
        "unit": "1"
      },
      "omega": {
        "quantity": "angular_velocity",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "E",
        "input": {
          "I": 2,
          "omega": 3
        },
        "expect": {
          "E": 9
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.rotation.moment_inertia_disk",
    "name_pl": "Moment bezwładności tarczy: I = 1/2 m r^2",
    "category": "physics",
    "tags": [
      "rotation"
    ],
    "forms": {
      "I": "0.5*m*r^2"
    },
    "variables": {
      "I": {
        "quantity": "moment_of_inertia",
        "unit": "1"
      },
      "m": {
        "quantity": "mass",
        "unit": "kg"
      },
      "r": {
        "quantity": "length",
        "unit": "m"
      }
    },
    "tests": [
      {
        "solve": "I",
        "input": {
          "m": 2,
          "r": 3
        },
        "expect": {
          "I": 9
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.rotation.moment_inertia_rod_center",
    "name_pl": "Moment bezwładności pręta (środek): I = 1/12 m L^2",
    "category": "physics",
    "tags": [
      "rotation"
    ],
    "forms": {
      "I": "(1/12)*m*L^2"
    },
    "variables": {
      "I": {
        "quantity": "moment_of_inertia",
        "unit": "1"
      },
      "m": {
        "quantity": "mass",
        "unit": "kg"
      },
      "L": {
        "quantity": "length",
        "unit": "m"
      }
    },
    "tests": [
      {
        "solve": "I",
        "input": {
          "m": 3,
          "L": 2
        },
        "expect": {
          "I": 1.0
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.fluids.continuity",
    "name_pl": "Równanie ciągłości: A1 v1 = A2 v2",
    "category": "physics",
    "tags": [
      "fluids"
    ],
    "forms": {
      "v2": "A1*v1/A2",
      "A2": "A1*v1/v2"
    },
    "variables": {
      "v2": {
        "quantity": "velocity",
        "unit": "m/s"
      },
      "A1": {
        "quantity": "area",
        "unit": "m^2",
        "min": 0.0
      },
      "v1": {
        "quantity": "velocity",
        "unit": "m/s"
      },
      "A2": {
        "quantity": "area",
        "unit": "m^2",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "v2",
        "input": {
          "A1": 2,
          "v1": 3,
          "A2": 6
        },
        "expect": {
          "v2": 1
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.fluids.bernoully_pressure_change",
    "name_pl": "Bernoulli: delta_p = 0.5 rho (v2^2 - v1^2)",
    "category": "physics",
    "tags": [
      "fluids"
    ],
    "forms": {
      "dp": "0.5*rho*(v2^2 - v1^2)"
    },
    "variables": {
      "dp": {
        "quantity": "pressure",
        "unit": "Pa"
      },
      "rho": {
        "quantity": "density",
        "unit": "1",
        "min": 0.0
      },
      "v1": {
        "quantity": "velocity",
        "unit": "m/s"
      },
      "v2": {
        "quantity": "velocity",
        "unit": "m/s"
      }
    },
    "tests": [
      {
        "solve": "dp",
        "input": {
          "rho": 1000,
          "v1": 1,
          "v2": 3
        },
        "expect": {
          "dp": 4000.0
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.electric.charge_from_current",
    "name_pl": "Ładunek: Q = I t",
    "category": "physics",
    "tags": [
      "electricity"
    ],
    "forms": {
      "Q": "I*t"
    },
    "variables": {
      "Q": {
        "quantity": "charge",
        "unit": "Coul"
      },
      "I": {
        "quantity": "current",
        "unit": "A"
      },
      "t": {
        "quantity": "time",
        "unit": "s",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "Q",
        "input": {
          "I": 2,
          "t": 3
        },
        "expect": {
          "Q": 6
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.electric.coulombs_law",
    "name_pl": "Prawo Coulomba: F = k q1 q2 / r^2",
    "category": "physics",
    "tags": [
      "electricity"
    ],
    "forms": {
      "F": "k*q1*q2/r^2"
    },
    "variables": {
      "F": {
        "quantity": "force",
        "unit": "N"
      },
      "k": {
        "quantity": "constant",
        "unit": "1",
        "const": true,
        "value": 8987551792.3
      },
      "q1": {
        "quantity": "charge",
        "unit": "Coul"
      },
      "q2": {
        "quantity": "charge",
        "unit": "Coul"
      },
      "r": {
        "quantity": "length",
        "unit": "m",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "F",
        "input": {
          "k": 8987551792.3,
          "q1": 1e-06,
          "q2": 1e-06,
          "r": 1
        },
        "expect": {
          "F": 0.0089875517923
        },
        "tolerance": 1e-06
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.electric.capacitor_energy",
    "name_pl": "Energia w kondensatorze: E = 1/2 C V^2",
    "category": "physics",
    "tags": [
      "electricity",
      "energy"
    ],
    "forms": {
      "E": "0.5*C*V^2"
    },
    "variables": {
      "E": {
        "quantity": "energy",
        "unit": "J"
      },
      "C": {
        "quantity": "capacitance",
        "unit": "F",
        "min": 0.0
      },
      "V": {
        "quantity": "voltage",
        "unit": "V"
      }
    },
    "tests": [
      {
        "solve": "E",
        "input": {
          "C": 1e-06,
          "V": 10
        },
        "expect": {
          "E": 4.9999999999999996e-05
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.thermo.isothermal_work",
    "name_pl": "Praca izotermiczna gazu doskonałego: W = n R T ln(V2/V1)",
    "category": "physics",
    "tags": [
      "thermodynamics"
    ],
    "forms": {
      "W": "n*R*T*ln(V2/V1)"
    },
    "variables": {
      "W": {
        "quantity": "energy",
        "unit": "J"
      },
      "n": {
        "quantity": "amount_of_substance",
        "unit": "mol",
        "min": 0.0
      },
      "R": {
        "quantity": "gas_constant",
        "unit": "J/(mol*K)",
        "const": true,
        "value": 8.314462618
      },
      "T": {
        "quantity": "temperature",
        "unit": "K",
        "min": 0.0
      },
      "V1": {
        "quantity": "volume",
        "unit": "m^3",
        "min": 0.0
      },
      "V2": {
        "quantity": "volume",
        "unit": "m^3",
        "min": 0.0
      }
    },
    "tests": [
      {
        "solve": "W",
        "input": {
          "n": 1,
          "R": 8.314462618,
          "T": 300,
          "V1": 0.01,
          "V2": 0.02
        },
        "expect": {
          "W": 1728.9438964613287
        },
        "tolerance": 1e-06
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.kinematics.projectile_range",
    "name_pl": "Zasięg rzutu (bez oporów): R = v^2 sin(2theta)/g",
    "category": "physics",
    "tags": [
      "kinematics"
    ],
    "forms": {
      "R": "v^2*sin(2*theta)/g"
    },
    "variables": {
      "R": {
        "quantity": "length",
        "unit": "m"
      },
      "v": {
        "quantity": "velocity",
        "unit": "m/s"
      },
      "theta": {
        "quantity": "angle",
        "unit": "rad"
      },
      "g": {
        "quantity": "acceleration",
        "unit": "m/s^2"
      }
    },
    "tests": [
      {
        "solve": "R",
        "input": {
          "v": 10,
          "theta": 0.7853981633974483,
          "g": 9.80665
        },
        "expect": {
          "R": 10.197162129779283
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.kinematics.projectile_time",
    "name_pl": "Czas lotu rzutu: T = 2 v sin(theta)/g",
    "category": "physics",
    "tags": [
      "kinematics"
    ],
    "forms": {
      "T": "2*v*sin(theta)/g"
    },
    "variables": {
      "T": {
        "quantity": "time",
        "unit": "s"
      },
      "v": {
        "quantity": "velocity",
        "unit": "m/s"
      },
      "theta": {
        "quantity": "angle",
        "unit": "rad"
      },
      "g": {
        "quantity": "acceleration",
        "unit": "m/s^2"
      }
    },
    "tests": [
      {
        "solve": "T",
        "input": {
          "v": 10,
          "theta": 0.5235987755982988,
          "g": 9.80665
        },
        "expect": {
          "T": 1.019716212977928
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.kinematics.projectile_max_height",
    "name_pl": "Maks. wysokość: H = v^2 sin^2(theta)/(2g)",
    "category": "physics",
    "tags": [
      "kinematics"
    ],
    "forms": {
      "H": "v^2*(sin(theta)^2)/(2*g)"
    },
    "variables": {
      "H": {
        "quantity": "length",
        "unit": "m"
      },
      "v": {
        "quantity": "velocity",
        "unit": "m/s"
      },
      "theta": {
        "quantity": "angle",
        "unit": "rad"
      },
      "g": {
        "quantity": "acceleration",
        "unit": "m/s^2"
      }
    },
    "tests": [
      {
        "solve": "H",
        "input": {
          "v": 10,
          "theta": 0.5235987755982988,
          "g": 9.80665
        },
        "expect": {
          "H": 1.27464526622241
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.waves.period",
    "name_pl": "Okres fali: T = 1/f",
    "category": "physics",
    "tags": [
      "waves"
    ],
    "forms": {
      "T": "1/f"
    },
    "variables": {
      "T": {
        "quantity": "time",
        "unit": "s"
      },
      "f": {
        "quantity": "frequency",
        "unit": "Hz"
      }
    },
    "tests": [
      {
        "solve": "T",
        "input": {
          "f": 2
        },
        "expect": {
          "T": 0.5
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.waves.angular_frequency",
    "name_pl": "Częstość kołowa: w = 2 pi f",
    "category": "physics",
    "tags": [
      "waves"
    ],
    "forms": {
      "w": "2*pi*f"
    },
    "variables": {
      "w": {
        "quantity": "angular_frequency",
        "unit": "1"
      },
      "pi": {
        "quantity": "constant",
        "unit": "1",
        "const": true,
        "value": 3.141592653589793
      },
      "f": {
        "quantity": "frequency",
        "unit": "Hz"
      }
    },
    "tests": [
      {
        "solve": "w",
        "input": {
          "f": 1,
          "pi": 3.141592653589793
        },
        "expect": {
          "w": 6.283185307179586
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.optics.magnification",
    "name_pl": "Powiększenie: M = -di/do",
    "category": "physics",
    "tags": [
      "optics"
    ],
    "forms": {
      "M": "-di/do"
    },
    "variables": {
      "M": {
        "quantity": "value",
        "unit": "1"
      },
      "di": {
        "quantity": "length",
        "unit": "m"
      },
      "do": {
        "quantity": "length",
        "unit": "m"
      }
    },
    "tests": [
      {
        "solve": "M",
        "input": {
          "di": 0.2,
          "do": 0.1
        },
        "expect": {
          "M": -2
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.optics.reflection",
    "name_pl": "Prawo odbicia: theta_r = theta_i",
    "category": "physics",
    "tags": [
      "optics"
    ],
    "forms": {
      "theta_r": "theta_i"
    },
    "variables": {
      "theta_r": {
        "quantity": "angle",
        "unit": "rad"
      },
      "theta_i": {
        "quantity": "angle",
        "unit": "rad"
      }
    },
    "tests": [
      {
        "solve": "theta_r",
        "input": {
          "theta_i": 0.5235987755982988
        },
        "expect": {
          "theta_r": 0.5235987755982988
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.thermo.linear_expansion",
    "name_pl": "Wydłużenie cieplne: dL = alpha L dT",
    "category": "physics",
    "tags": [
      "thermo"
    ],
    "forms": {
      "dL": "alpha*L*dT"
    },
    "variables": {
      "dL": {
        "quantity": "length",
        "unit": "m"
      },
      "alpha": {
        "quantity": "value",
        "unit": "1"
      },
      "L": {
        "quantity": "length",
        "unit": "m"
      },
      "dT": {
        "quantity": "temperature_diff",
        "unit": "K"
      }
    },
    "tests": [
      {
        "solve": "dL",
        "input": {
          "alpha": 1e-05,
          "L": 2,
          "dT": 100
        },
        "expect": {
          "dL": 0.002
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.thermo.efficiency",
    "name_pl": "Sprawność: eta = W_out / Q_in",
    "category": "physics",
    "tags": [
      "thermo"
    ],
    "forms": {
      "eta": "Wout/Qin"
    },
    "variables": {
      "eta": {
        "quantity": "value",
        "unit": "1"
      },
      "Wout": {
        "quantity": "energy",
        "unit": "J"
      },
      "Qin": {
        "quantity": "energy",
        "unit": "J"
      }
    },
    "tests": [
      {
        "solve": "eta",
        "input": {
          "Wout": 40,
          "Qin": 100
        },
        "expect": {
          "eta": 0.4
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.electric.voltage",
    "name_pl": "Napięcie: V = W/Q",
    "category": "physics",
    "tags": [
      "electric"
    ],
    "forms": {
      "V": "W/Q"
    },
    "variables": {
      "V": {
        "quantity": "voltage",
        "unit": "V"
      },
      "W": {
        "quantity": "energy",
        "unit": "J"
      },
      "Q": {
        "quantity": "charge",
        "unit": "Coul"
      }
    },
    "tests": [
      {
        "solve": "V",
        "input": {
          "W": 10,
          "Q": 2
        },
        "expect": {
          "V": 5
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.electric.electric_power",
    "name_pl": "Moc elektryczna: P = V I",
    "category": "physics",
    "tags": [
      "electric"
    ],
    "forms": {
      "P": "V*I"
    },
    "variables": {
      "P": {
        "quantity": "power",
        "unit": "W"
      },
      "V": {
        "quantity": "voltage",
        "unit": "V"
      },
      "I": {
        "quantity": "current",
        "unit": "A"
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "V": 12,
          "I": 2
        },
        "expect": {
          "P": 24
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.modern.photon_energy",
    "name_pl": "Energia fotonu: E = h f",
    "category": "physics",
    "tags": [
      "modern"
    ],
    "forms": {
      "E": "h*f"
    },
    "variables": {
      "E": {
        "quantity": "energy",
        "unit": "J"
      },
      "h": {
        "quantity": "constant",
        "unit": "1",
        "const": true,
        "value": 6.62607015e-34
      },
      "f": {
        "quantity": "frequency",
        "unit": "Hz"
      }
    },
    "tests": [
      {
        "solve": "E",
        "input": {
          "h": 6.62607015e-34,
          "f": 100000000000000.0
        },
        "expect": {
          "E": 6.62607015e-20
        },
        "tolerance": 1e-30
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.modern.light_speed",
    "name_pl": "Prędkość światła c",
    "category": "physics",
    "tags": [
      "modern"
    ],
    "forms": {
      "c": "c"
    },
    "variables": {
      "c": {
        "quantity": "velocity",
        "unit": "m/s",
        "const": true,
        "value": 299792458.0
      }
    },
    "tests": [
      {
        "solve": "c",
        "input": {},
        "expect": {
          "c": 299792458.0
        },
        "tolerance": 1e-06
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.mechanics.friction",
    "name_pl": "Siła tarcia: Ff = mu N",
    "category": "physics",
    "tags": [
      "mechanics"
    ],
    "forms": {
      "Ff": "mu*N"
    },
    "variables": {
      "Ff": {
        "quantity": "force",
        "unit": "N"
      },
      "mu": {
        "quantity": "value",
        "unit": "1"
      },
      "N": {
        "quantity": "force",
        "unit": "N"
      }
    },
    "tests": [
      {
        "solve": "Ff",
        "input": {
          "mu": 0.2,
          "N": 100
        },
        "expect": {
          "Ff": 20
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.mechanics.weight",
    "name_pl": "Ciężar: Fg = m g",
    "category": "physics",
    "tags": [
      "mechanics"
    ],
    "forms": {
      "Fg": "m*g"
    },
    "variables": {
      "Fg": {
        "quantity": "force",
        "unit": "N"
      },
      "m": {
        "quantity": "mass",
        "unit": "kg"
      },
      "g": {
        "quantity": "acceleration",
        "unit": "m/s^2",
        "const": true,
        "value": 9.80665
      }
    },
    "tests": [
      {
        "solve": "Fg",
        "input": {
          "m": 2,
          "g": 9.80665
        },
        "expect": {
          "Fg": 19.6133
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.mechanics.incline_component",
    "name_pl": "Składowa ciężaru na równi: F = m g sin(theta)",
    "category": "physics",
    "tags": [
      "mechanics"
    ],
    "forms": {
      "F": "m*g*sin(theta)"
    },
    "variables": {
      "F": {
        "quantity": "force",
        "unit": "N"
      },
      "m": {
        "quantity": "mass",
        "unit": "kg"
      },
      "g": {
        "quantity": "acceleration",
        "unit": "m/s^2",
        "const": true,
        "value": 9.80665
      },
      "theta": {
        "quantity": "angle",
        "unit": "rad"
      }
    },
    "tests": [
      {
        "solve": "F",
        "input": {
          "m": 2,
          "g": 9.80665,
          "theta": 0.5235987755982988
        },
        "expect": {
          "F": 9.806649999999998
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.mechanics.pressure_from_density",
    "name_pl": "Ciśnienie dynamiczne: q = 1/2 rho v^2",
    "category": "physics",
    "tags": [
      "mechanics"
    ],
    "forms": {
      "q": "0.5*rho*v^2"
    },
    "variables": {
      "q": {
        "quantity": "pressure",
        "unit": "Pa"
      },
      "rho": {
        "quantity": "density",
        "unit": "1"
      },
      "v": {
        "quantity": "velocity",
        "unit": "m/s"
      }
    },
    "tests": [
      {
        "solve": "q",
        "input": {
          "rho": 1.2,
          "v": 10
        },
        "expect": {
          "q": 60.0
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.optics.diopter",
    "name_pl": "Moc optyczna (dioptrie): D = 1/f",
    "category": "physics",
    "tags": [
      "optics"
    ],
    "forms": {
      "D": "1/f"
    },
    "variables": {
      "D": {
        "quantity": "value",
        "unit": "1"
      },
      "f": {
        "quantity": "length",
        "unit": "m"
      }
    },
    "tests": [
      {
        "solve": "D",
        "input": {
          "f": 0.5
        },
        "expect": {
          "D": 2
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.acoustics.db_power",
    "name_pl": "Poziom dB (moc): L = 10 log10(P/P0)",
    "category": "physics",
    "tags": [
      "acoustics"
    ],
    "forms": {
      "L": "10*log10(P/P0)"
    },
    "variables": {
      "L": {
        "quantity": "value",
        "unit": "1"
      },
      "P": {
        "quantity": "value",
        "unit": "1"
      },
      "P0": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "L",
        "input": {
          "P": 100,
          "P0": 1
        },
        "expect": {
          "L": 20
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.acoustics.db_voltage",
    "name_pl": "Poziom dB (napięcie): L = 20 log10(V/V0)",
    "category": "physics",
    "tags": [
      "acoustics"
    ],
    "forms": {
      "L": "20*log10(V/V0)"
    },
    "variables": {
      "L": {
        "quantity": "value",
        "unit": "1"
      },
      "V": {
        "quantity": "value",
        "unit": "1"
      },
      "V0": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "L",
        "input": {
          "V": 10,
          "V0": 1
        },
        "expect": {
          "L": 20
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.materials.resistance_resistivity",
    "name_pl": "Opór z oporności właściwej: R = rho L / A",
    "category": "physics",
    "tags": [
      "materials"
    ],
    "forms": {
      "R": "rho*L/A"
    },
    "variables": {
      "R": {
        "quantity": "resistance",
        "unit": "Ohm"
      },
      "rho": {
        "quantity": "value",
        "unit": "1"
      },
      "L": {
        "quantity": "length",
        "unit": "m"
      },
      "A": {
        "quantity": "area",
        "unit": "m^2"
      }
    },
    "tests": [
      {
        "solve": "R",
        "input": {
          "rho": 1.7e-08,
          "L": 10,
          "A": 1e-06
        },
        "expect": {
          "R": 0.17
        },
        "tolerance": 1e-18
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.materials.conductivity",
    "name_pl": "Przewodność: sigma = 1/rho",
    "category": "physics",
    "tags": [
      "materials"
    ],
    "forms": {
      "sigma": "1/rho"
    },
    "variables": {
      "sigma": {
        "quantity": "value",
        "unit": "1"
      },
      "rho": {
        "quantity": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "sigma",
        "input": {
          "rho": 2
        },
        "expect": {
          "sigma": 0.5
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.electric.parallel_plate_capacitor",
    "name_pl": "Kondensator płaski: C = eps A / d",
    "category": "physics",
    "tags": [
      "electric"
    ],
    "forms": {
      "C": "eps*A/d"
    },
    "variables": {
      "C": {
        "quantity": "capacitance",
        "unit": "F"
      },
      "eps": {
        "quantity": "value",
        "unit": "1"
      },
      "A": {
        "quantity": "area",
        "unit": "m^2"
      },
      "d": {
        "quantity": "length",
        "unit": "m"
      }
    },
    "tests": [
      {
        "solve": "C",
        "input": {
          "eps": 8.8541878128e-12,
          "A": 0.0001,
          "d": 0.001
        },
        "expect": {
          "C": 8.854187812800001e-13
        },
        "tolerance": 1e-18
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.electric.eps0",
    "name_pl": "Przenikalność elektryczna próżni eps0",
    "category": "physics",
    "tags": [
      "electric"
    ],
    "forms": {
      "eps0": "eps0"
    },
    "variables": {
      "eps0": {
        "quantity": "value",
        "unit": "1",
        "const": true,
        "value": 8.8541878128e-12
      }
    },
    "tests": [
      {
        "solve": "eps0",
        "input": {},
        "expect": {
          "eps0": 8.8541878128e-12
        },
        "tolerance": 1e-20
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.mechanics.pressure_depth",
    "name_pl": "Ciśnienie całkowite na głębokości: p = p0 + rho g h",
    "category": "physics",
    "tags": [
      "mechanics"
    ],
    "forms": {
      "p": "p0 + rho*g*h"
    },
    "variables": {
      "p": {
        "quantity": "pressure",
        "unit": "Pa"
      },
      "p0": {
        "quantity": "pressure",
        "unit": "Pa"
      },
      "rho": {
        "quantity": "density",
        "unit": "1"
      },
      "g": {
        "quantity": "acceleration",
        "unit": "m/s^2",
        "const": true,
        "value": 9.80665
      },
      "h": {
        "quantity": "length",
        "unit": "m"
      }
    },
    "tests": [
      {
        "solve": "p",
        "input": {
          "p0": 101325,
          "rho": 1000,
          "g": 9.80665,
          "h": 2
        },
        "expect": {
          "p": 120938.3
        },
        "tolerance": 1e-06
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.thermo.carnot_efficiency",
    "name_pl": "Sprawność Carnota: eta = 1 - Tc/Th",
    "category": "physics",
    "tags": [
      "thermo"
    ],
    "forms": {
      "eta": "1 - Tc/Th"
    },
    "variables": {
      "eta": {
        "quantity": "value",
        "unit": "1"
      },
      "Tc": {
        "quantity": "temperature",
        "unit": "K"
      },
      "Th": {
        "quantity": "temperature",
        "unit": "K"
      }
    },
    "tests": [
      {
        "solve": "eta",
        "input": {
          "Tc": 300,
          "Th": 600
        },
        "expect": {
          "eta": 0.5
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.mechanics.power_force_velocity",
    "name_pl": "Moc mechaniczna: P = F v",
    "category": "physics",
    "tags": [
      "mechanics"
    ],
    "forms": {
      "P": "F*v"
    },
    "variables": {
      "P": {
        "quantity": "power",
        "unit": "W"
      },
      "F": {
        "quantity": "force",
        "unit": "N"
      },
      "v": {
        "quantity": "velocity",
        "unit": "m/s"
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "F": 10,
          "v": 3
        },
        "expect": {
          "P": 30
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.rotation.power_torque",
    "name_pl": "Moc w ruchu obrotowym: P = tau omega",
    "category": "physics",
    "tags": [
      "rotation"
    ],
    "forms": {
      "P": "tau*omega"
    },
    "variables": {
      "P": {
        "quantity": "power",
        "unit": "W"
      },
      "tau": {
        "quantity": "torque",
        "unit": "1"
      },
      "omega": {
        "quantity": "angular_velocity",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "P",
        "input": {
          "tau": 5,
          "omega": 2
        },
        "expect": {
          "P": 10
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.fluids.buoyant_force",
    "name_pl": "Siła wyporu: Fb = rho g V",
    "category": "physics",
    "tags": [
      "fluids"
    ],
    "forms": {
      "Fb": "rho*g*V"
    },
    "variables": {
      "Fb": {
        "quantity": "force",
        "unit": "N"
      },
      "rho": {
        "quantity": "density",
        "unit": "1"
      },
      "g": {
        "quantity": "acceleration",
        "unit": "m/s^2",
        "const": true,
        "value": 9.80665
      },
      "V": {
        "quantity": "volume",
        "unit": "m^3"
      }
    },
    "tests": [
      {
        "solve": "Fb",
        "input": {
          "rho": 1000,
          "g": 9.80665,
          "V": 0.01
        },
        "expect": {
          "Fb": 98.0665
        },
        "tolerance": 1e-12
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.waves.frequency_from_period",
    "name_pl": "Częstotliwość: f = 1/T",
    "category": "physics",
    "tags": [
      "waves"
    ],
    "forms": {
      "f": "1/T"
    },
    "variables": {
      "f": {
        "quantity": "frequency",
        "unit": "Hz"
      },
      "T": {
        "quantity": "time",
        "unit": "s"
      }
    },
    "tests": [
      {
        "solve": "f",
        "input": {
          "T": 0.2
        },
        "expect": {
          "f": 5
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.optics.f_number",
    "name_pl": "Liczba przysłony: N = f/D",
    "category": "physics",
    "tags": [
      "optics"
    ],
    "forms": {
      "N": "f/D"
    },
    "variables": {
      "N": {
        "quantity": "value",
        "unit": "1"
      },
      "f": {
        "quantity": "length",
        "unit": "m"
      },
      "D": {
        "quantity": "length",
        "unit": "m"
      }
    },
    "tests": [
      {
        "solve": "N",
        "input": {
          "f": 0.05,
          "D": 0.025
        },
        "expect": {
          "N": 2
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.mechanics.average_acceleration",
    "name_pl": "Średnie przyspieszenie: a = dv/dt",
    "category": "physics",
    "tags": [
      "mechanics"
    ],
    "forms": {
      "a": "dv/dt"
    },
    "variables": {
      "a": {
        "quantity": "acceleration",
        "unit": "m/s^2"
      },
      "dv": {
        "quantity": "velocity",
        "unit": "m/s"
      },
      "dt": {
        "quantity": "time",
        "unit": "s"
      }
    },
    "tests": [
      {
        "solve": "a",
        "input": {
          "dv": 10,
          "dt": 2
        },
        "expect": {
          "a": 5
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "physics.mechanics.mechanical_advantage",
    "name_pl": "Przewaga mechaniczna: MA = F_out/F_in",
    "category": "physics",
    "tags": [
      "mechanics"
    ],
    "forms": {
      "MA": "Fout/Fin"
    },
    "variables": {
      "MA": {
        "quantity": "value",
        "unit": "1"
      },
      "Fout": {
        "quantity": "force",
        "unit": "N"
      },
      "Fin": {
        "quantity": "force",
        "unit": "N"
      }
    },
    "tests": [
      {
        "solve": "MA",
        "input": {
          "Fout": 200,
          "Fin": 50
        },
        "expect": {
          "MA": 4
        }
      }
    ],
    "tier": "specialist",
    "kind": "calculator"
  },
  {
    "id": "stats.mean",
    "name_pl": "Średnia arytmetyczna: mean = sum/n (dla 2 liczb)",
    "category": "stats",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "basics",
      "mean"
    ],
    "forms": {
      "mean": "(x1+x2)/2"
    },
    "variables": {
      "mean": {
        "kind": "value",
        "unit": "1"
      },
      "x1": {
        "kind": "value",
        "unit": "1"
      },
      "x2": {
        "kind": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "mean",
        "input": {
          "x1": 2,
          "x2": 4
        },
        "expect": {
          "mean": 3
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "stats.variance_population_2",
    "name_pl": "Wariancja populacyjna (2 wartości): var = ((x1-mean)^2+(x2-mean)^2)/2",
    "category": "stats",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "basics",
      "variance"
    ],
    "forms": {
      "var": "((x1-mean)^2 + (x2-mean)^2)/2",
      "mean": "(x1+x2)/2"
    },
    "variables": {
      "var": {
        "kind": "value",
        "unit": "1"
      },
      "x1": {
        "kind": "value",
        "unit": "1"
      },
      "x2": {
        "kind": "value",
        "unit": "1"
      },
      "mean": {
        "kind": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "var",
        "input": {
          "x1": 2,
          "x2": 4
        },
        "expect": {
          "var": 1
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "stats.stddev_population_2",
    "name_pl": "Odchylenie standardowe populacyjne (2 wartości): sd = sqrt(var)",
    "category": "stats",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "basics",
      "stddev"
    ],
    "forms": {
      "sd": "sqrt(var)",
      "var": "((x1-mean)^2 + (x2-mean)^2)/2",
      "mean": "(x1+x2)/2"
    },
    "variables": {
      "sd": {
        "kind": "value",
        "unit": "1"
      },
      "x1": {
        "kind": "value",
        "unit": "1"
      },
      "x2": {
        "kind": "value",
        "unit": "1"
      },
      "var": {
        "kind": "value",
        "unit": "1"
      },
      "mean": {
        "kind": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "sd",
        "input": {
          "x1": 2,
          "x2": 4
        },
        "expect": {
          "sd": 1
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "stats.z_score",
    "name_pl": "Z-score: z = (x - mean) / sd",
    "category": "stats",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "basics",
      "zscore"
    ],
    "forms": {
      "z": "(x-mean)/sd"
    },
    "variables": {
      "z": {
        "kind": "value",
        "unit": "1"
      },
      "x": {
        "kind": "value",
        "unit": "1"
      },
      "mean": {
        "kind": "value",
        "unit": "1"
      },
      "sd": {
        "kind": "value",
        "unit": "1",
        "min": 1e-06
      }
    },
    "tests": [
      {
        "solve": "z",
        "input": {
          "x": 110,
          "mean": 100,
          "sd": 10
        },
        "expect": {
          "z": 1
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "stats.ci95_mean_known_sigma",
    "name_pl": "Przedział ufności 95% (sigma znane): half = 1.96*sigma/sqrt(n)",
    "category": "stats",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "ci",
      "approx"
    ],
    "forms": {
      "half": "1.96*sigma/sqrt(n)"
    },
    "variables": {
      "half": {
        "kind": "value",
        "unit": "1"
      },
      "sigma": {
        "kind": "value",
        "unit": "1",
        "min": 0
      },
      "n": {
        "kind": "count",
        "unit": "1",
        "min": 1
      }
    },
    "tests": [
      {
        "solve": "half",
        "input": {
          "sigma": 10,
          "n": 100
        },
        "expect": {
          "half": 1.96
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "stats.linear_regression_slope_2",
    "name_pl": "Regresja liniowa (2 punkty): slope = (y2-y1)/(x2-x1)",
    "category": "stats",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "regression",
      "basics"
    ],
    "forms": {
      "m": "(y2-y1)/(x2-x1)"
    },
    "variables": {
      "m": {
        "kind": "value",
        "unit": "1"
      },
      "x1": {
        "kind": "value",
        "unit": "1"
      },
      "y1": {
        "kind": "value",
        "unit": "1"
      },
      "x2": {
        "kind": "value",
        "unit": "1"
      },
      "y2": {
        "kind": "value",
        "unit": "1"
      }
    },
    "tests": [
      {
        "solve": "m",
        "input": {
          "x1": 0,
          "y1": 0,
          "x2": 2,
          "y2": 4
        },
        "expect": {
          "m": 2
        },
        "tolerance": 1e-09
      }
    ]
  },
  {
    "id": "stats.error_propagation_sum",
    "name_pl": "Propagacja błędu (suma): sigma = sqrt(s1^2 + s2^2)",
    "category": "stats",
    "tier": "specialist",
    "kind": "calculator",
    "tags": [
      "errors",
      "measurement"
    ],
    "forms": {
      "s": "sqrt(s1^2 + s2^2)"
    },
    "variables": {
      "s": {
        "kind": "value",
        "unit": "1"
      },
      "s1": {
        "kind": "value",
        "unit": "1",
        "min": 0
      },
      "s2": {
        "kind": "value",
        "unit": "1",
        "min": 0
      }
    },
    "tests": [
      {
        "solve": "s",
        "input": {
          "s1": 3,
          "s2": 4
        },
        "expect": {
          "s": 5
        },
        "tolerance": 1e-09
      }
    ]
  }
] as const;
export const UNITS = {
  "format_version": 1,
  "catalog_version": "1.2.0",
  "canonical_units": [
    "m",
    "s",
    "kg",
    "K",
    "A",
    "V",
    "Ohm",
    "F",
    "Hz",
    "Pa",
    "J",
    "W",
    "m^2",
    "m^3",
    "rad",
    "PLN",
    "1"
  ],
  "dimensions": {
    "1": {
      "L": 0,
      "M": 0,
      "T": 0,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "m": {
      "L": 1,
      "M": 0,
      "T": 0,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "cm": {
      "L": 1,
      "M": 0,
      "T": 0,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "mm": {
      "L": 1,
      "M": 0,
      "T": 0,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "km": {
      "L": 1,
      "M": 0,
      "T": 0,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "s": {
      "L": 0,
      "M": 0,
      "T": 1,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "min": {
      "L": 0,
      "M": 0,
      "T": 1,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "h": {
      "L": 0,
      "M": 0,
      "T": 1,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "kg": {
      "L": 0,
      "M": 1,
      "T": 0,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "g": {
      "L": 0,
      "M": 1,
      "T": 0,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "K": {
      "L": 0,
      "M": 0,
      "T": 0,
      "I": 0,
      "Th": 1,
      "N": 0,
      "J": 0
    },
    "mol": {
      "L": 0,
      "M": 0,
      "T": 0,
      "I": 0,
      "Th": 0,
      "N": 1,
      "J": 0
    },
    "A": {
      "L": 0,
      "M": 0,
      "T": 0,
      "I": 1,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "V": {
      "L": 2,
      "M": 1,
      "T": -3,
      "I": -1,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "mV": {
      "L": 2,
      "M": 1,
      "T": -3,
      "I": -1,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "Ohm": {
      "L": 2,
      "M": 1,
      "T": -3,
      "I": -2,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "kOhm": {
      "L": 2,
      "M": 1,
      "T": -3,
      "I": -2,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "MOhm": {
      "L": 2,
      "M": 1,
      "T": -3,
      "I": -2,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "F": {
      "L": -2,
      "M": -1,
      "T": 4,
      "I": 2,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "uF": {
      "L": -2,
      "M": -1,
      "T": 4,
      "I": 2,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "nF": {
      "L": -2,
      "M": -1,
      "T": 4,
      "I": 2,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "Hz": {
      "L": 0,
      "M": 0,
      "T": -1,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "kHz": {
      "L": 0,
      "M": 0,
      "T": -1,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "W": {
      "L": 2,
      "M": 1,
      "T": -3,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "J": {
      "L": 2,
      "M": 1,
      "T": -2,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "kJ": {
      "L": 2,
      "M": 1,
      "T": -2,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "N": {
      "L": 1,
      "M": 1,
      "T": -2,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "Pa": {
      "L": -1,
      "M": 1,
      "T": -2,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "kPa": {
      "L": -1,
      "M": 1,
      "T": -2,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "bar": {
      "L": -1,
      "M": 1,
      "T": -2,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "atm": {
      "L": -1,
      "M": 1,
      "T": -2,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "m^2": {
      "L": 2,
      "M": 0,
      "T": 0,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "cm^2": {
      "L": 2,
      "M": 0,
      "T": 0,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "m^3": {
      "L": 3,
      "M": 0,
      "T": 0,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "L": {
      "L": 3,
      "M": 0,
      "T": 0,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "rad": {
      "L": 0,
      "M": 0,
      "T": 0,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "deg": {
      "L": 0,
      "M": 0,
      "T": 0,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "PLN": {
      "L": 0,
      "M": 0,
      "T": 0,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "H": {
      "L": 2,
      "M": 1,
      "T": -2,
      "I": -2,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "mH": {
      "L": 2,
      "M": 1,
      "T": -2,
      "I": -2,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "uH": {
      "L": 2,
      "M": 1,
      "T": -2,
      "I": -2,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "Coul": {
      "L": 0,
      "M": 0,
      "T": 1,
      "I": 1,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "in": {
      "L": 1,
      "M": 0,
      "T": 0,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "ft": {
      "L": 1,
      "M": 0,
      "T": 0,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "mi": {
      "L": 1,
      "M": 0,
      "T": 0,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "mg": {
      "L": 0,
      "M": 1,
      "T": 0,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "lb": {
      "L": 0,
      "M": 1,
      "T": 0,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "oz": {
      "L": 0,
      "M": 1,
      "T": 0,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "mL": {
      "L": 3,
      "M": 0,
      "T": 0,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "gal_us": {
      "L": 3,
      "M": 0,
      "T": 0,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "km/h": {
      "L": 1,
      "M": 0,
      "T": -1,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "m/s": {
      "L": 1,
      "M": 0,
      "T": -1,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "mph": {
      "L": 1,
      "M": 0,
      "T": -1,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "day": {
      "L": 0,
      "M": 0,
      "T": 1,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "cup": {
      "L": 3,
      "M": 0,
      "T": 0,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "tbsp": {
      "L": 3,
      "M": 0,
      "T": 0,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    },
    "tsp": {
      "L": 3,
      "M": 0,
      "T": 0,
      "I": 0,
      "Th": 0,
      "N": 0,
      "J": 0
    }
  },
  "conversions": {
    "mm->m": 0.001,
    "cm->m": 0.01,
    "km->m": 1000.0,
    "min->s": 60.0,
    "h->s": 3600.0,
    "g->kg": 0.001,
    "mV->V": 0.001,
    "kOhm->Ohm": 1000.0,
    "MOhm->Ohm": 1000000.0,
    "uF->F": 1e-06,
    "nF->F": 1e-09,
    "kHz->Hz": 1000.0,
    "kPa->Pa": 1000.0,
    "bar->Pa": 100000.0,
    "atm->Pa": 101325.0,
    "kJ->J": 1000.0,
    "L->m^3": 0.001,
    "deg->rad": 0.017453292519943295,
    "cm^2->m^2": 0.0001,
    "m->mm": 1000.0,
    "m->cm": 100.0,
    "m->km": 0.001,
    "s->min": 0.016666666666666666,
    "s->h": 0.0002777777777777778,
    "kg->g": 1000.0,
    "V->mV": 1000.0,
    "Ohm->kOhm": 0.001,
    "Ohm->MOhm": 1e-06,
    "F->uF": 1000000.0,
    "F->nF": 999999999.9999999,
    "Hz->kHz": 0.001,
    "Pa->kPa": 0.001,
    "Pa->bar": 1e-05,
    "Pa->atm": 9.869232667160129e-06,
    "J->kJ": 0.001,
    "m^3->L": 1000.0,
    "rad->deg": 57.29577951308232,
    "m^2->cm^2": 10000.0,
    "mH->H": 0.001,
    "uH->H": 1e-06,
    "H->mH": 1000.0,
    "H->uH": 1000000.0,
    "cm->mm": 10.0,
    "mm->cm": 0.1,
    "in->cm": 2.54,
    "cm->in": 0.39370078740157477,
    "ft->m": 0.3048,
    "m->ft": 3.280839895013123,
    "mi->km": 1.609344,
    "km->mi": 0.621371192237334,
    "g->mg": 1000.0,
    "mg->g": 0.001,
    "lb->kg": 0.45359237,
    "kg->lb": 2.2046226218487757,
    "oz->g": 28.349523125,
    "g->oz": 0.035273961949580414,
    "L->mL": 1000.0,
    "mL->L": 0.001,
    "gal_us->L": 3.785411784,
    "L->gal_us": 0.26417205235814845,
    "cup->mL": 240.0,
    "mL->cup": 0.004166666666666667,
    "tbsp->mL": 15.0,
    "mL->tbsp": 0.06666666666666667,
    "tsp->mL": 5.0,
    "mL->tsp": 0.2,
    "h->min": 60.0,
    "min->h": 0.016666666666666666,
    "day->h": 24.0,
    "h->day": 0.041666666666666664,
    "km/h->m/s": 0.2777777778,
    "m/s->km/h": 3.599999999712,
    "mph->km/h": 1.609344,
    "km/h->mph": 0.621371192237334
  },
  "note_pl": "To jest celowo mały, praktyczny moduł walidacji i konwersji jednostek dla kalkulatorów. Waluty nie są przeliczane (brak kursów)."
} as const;
