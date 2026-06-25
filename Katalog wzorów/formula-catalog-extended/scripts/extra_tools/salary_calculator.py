
def salary_uop(brutto: float, tax_rate=0.12, zus_rate=0.1371):
    zus = brutto * zus_rate
    tax = (brutto - zus) * tax_rate
    netto = brutto - zus - tax
    return {"brutto": brutto, "zus": zus, "tax": tax, "netto": netto}

def salary_b2b(invoice: float, tax_rate=0.19):
    tax = invoice * tax_rate
    netto = invoice - tax
    return {"invoice": invoice, "tax": tax, "netto": netto}
