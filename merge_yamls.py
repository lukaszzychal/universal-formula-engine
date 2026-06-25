import yaml
from pathlib import Path

v1_3_dir = Path("Katalog wzorów/formula-catalog-extended-v1.3.0/bundles")
v1_4_dir = Path("Katalog wzorów/formula-catalog-extended/bundles")

for p3 in v1_3_dir.glob("**/*.yaml"):
    p4 = v1_4_dir / p3.relative_to(v1_3_dir)
    if p4.exists():
        with open(p3, 'r') as f:
            d3 = yaml.safe_load(f)
        with open(p4, 'r') as f:
            d4 = yaml.safe_load(f)
        
        f3_map = {f['id']: f for f in d3.get('formulas', [])}
        changed = False
        for f4 in d4.get('formulas', []):
            fid = f4['id']
            if fid in f3_map:
                if 'requires' in f3_map[fid] and 'requires' not in f4:
                    f4['requires'] = f3_map[fid]['requires']
                    changed = True
                if 'outputs' in f3_map[fid] and 'outputs' not in f4:
                    f4['outputs'] = f3_map[fid]['outputs']
                    changed = True
        
        if changed:
            with open(p4, 'w') as f:
                yaml.dump(d4, f, allow_unicode=True, sort_keys=False, default_flow_style=False)
