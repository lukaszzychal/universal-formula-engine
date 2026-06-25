
def bmi(weight_kg: float, height_m: float) -> float:
    return weight_kg / (height_m ** 2)

def bmi_category(value: float) -> str:
    if value < 18.5:
        return "niedowaga"
    elif value < 25:
        return "waga prawidlowa"
    elif value < 30:
        return "nadwaga"
    else:
        return "otylosc"
