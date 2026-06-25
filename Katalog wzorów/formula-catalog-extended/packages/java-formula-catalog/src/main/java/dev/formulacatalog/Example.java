package dev.formulacatalog;

import java.util.Map;

public final class Example {
    public static void main(String[] args) {
        String path = System.getenv().getOrDefault("FC_FORMULAS", "dist/v1/formulas.json");
        try (var cat = new FormulaCatalog(path)) {
            double v = cat.evaluate("physics.kinematics.v", "v", Map.of("s", 100.0, "t", 20.0));
            System.out.println(v);
        }
    }
}
