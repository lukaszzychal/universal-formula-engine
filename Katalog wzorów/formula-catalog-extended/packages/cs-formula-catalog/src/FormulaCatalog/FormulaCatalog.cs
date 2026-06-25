using System;
using System.Collections.Generic;
using System.Linq;
using System.Runtime.InteropServices;

namespace FormulaCatalog;

public sealed class FormulaCatalog : IDisposable
{
    private IntPtr _handle;

    public FormulaCatalog(string formulasJsonPath)
    {
        var rc = Native.fc_catalog_load(formulasJsonPath, out _handle);
        if (rc != 0 || _handle == IntPtr.Zero)
        {
            throw new InvalidOperationException(GetLastError());
        }
    }

    public double Evaluate(string formulaId, string solve, IReadOnlyDictionary<string, double> input)
    {
        var keys = input.Keys.ToArray();
        var values = input.Values.ToArray();
        var rc = Native.fc_evaluate(_handle, formulaId, solve, keys.Length, keys, values, out var result);
        if (rc != 0) throw new InvalidOperationException(GetLastError());
        return result;
    }

    private static string GetLastError()
    {
        var p = Native.fc_last_error();
        return p == IntPtr.Zero ? "Nieznany błąd" : Marshal.PtrToStringAnsi(p) ?? "Nieznany błąd";
    }

    public void Dispose()
    {
        if (_handle != IntPtr.Zero)
        {
            Native.fc_catalog_free(_handle);
            _handle = IntPtr.Zero;
        }
        GC.SuppressFinalize(this);
    }
}
