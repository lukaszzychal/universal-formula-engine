package dev.formulacatalog;

import java.util.Map;

public final class FormulaCatalog implements AutoCloseable {
    static {
        // Nazwa JNI lib: np. "formula_catalog_jni"
        System.loadLibrary("formula_catalog_jni");
    }

    private long handle;

    public FormulaCatalog(String formulasJsonPath) {
        this.handle = nativeLoad(formulasJsonPath);
        if (this.handle == 0) {
            throw new IllegalStateException(nativeLastError());
        }
    }

    public double evaluate(String formulaId, String solve, Map<String, Double> input) {
        String[] keys = input.keySet().toArray(new String[0]);
        double[] values = new double[keys.length];
        for (int i=0;i<keys.length;i++) values[i] = input.get(keys[i]);
        double out = nativeEval(handle, formulaId, solve, keys, values);
        // jeśli JNI zwraca NaN jako błąd - też można tu wyjątek
        return out;
    }

    @Override
    public void close() {
        if (handle != 0) {
            nativeFree(handle);
            handle = 0;
        }
    }

    private static native long nativeLoad(String formulasJsonPath);
    private static native void nativeFree(long handle);
    private static native double nativeEval(long handle, String formulaId, String solve, String[] keys, double[] values);
    private static native String nativeLastError();
}
