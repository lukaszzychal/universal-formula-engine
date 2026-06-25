using System;
using System.Runtime.InteropServices;

namespace FormulaCatalog;

internal static class Native
{
    // Nazwa biblioteki: zmień na właściwą (np. "formula_catalog" / "libformula_catalog")
    private const string Lib = "formula_catalog";

    [DllImport(Lib, CallingConvention = CallingConvention.Cdecl)]
    internal static extern int fc_catalog_load(string formulasJsonPath, out IntPtr catalog);

    [DllImport(Lib, CallingConvention = CallingConvention.Cdecl)]
    internal static extern void fc_catalog_free(IntPtr catalog);

    [DllImport(Lib, CallingConvention = CallingConvention.Cdecl)]
    internal static extern int fc_evaluate(
        IntPtr catalog,
        string formulaId,
        string solve,
        int n,
        string[] keys,
        double[] values,
        out double result
    );

    [DllImport(Lib, CallingConvention = CallingConvention.Cdecl)]
    internal static extern IntPtr fc_last_error();
}
