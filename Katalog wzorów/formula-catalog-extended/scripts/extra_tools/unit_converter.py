
UNIT_FACTORS = {
    "m_to_km": 0.001,
    "km_to_m": 1000,
    "kg_to_g": 1000,
    "g_to_kg": 0.001,
    "c_to_k": lambda c: c + 273.15,
    "k_to_c": lambda k: k - 273.15
}

def convert(value, conversion_key):
    factor = UNIT_FACTORS[conversion_key]
    if callable(factor):
        return factor(value)
    return value * factor
