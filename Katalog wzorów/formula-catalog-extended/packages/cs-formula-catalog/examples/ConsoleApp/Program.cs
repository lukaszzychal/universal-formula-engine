using FormulaCatalog;

var path = Environment.GetEnvironmentVariable("FC_FORMULAS") ?? "dist/v1/formulas.json";
using var cat = new FormulaCatalog.FormulaCatalog(path);

var v = cat.Evaluate("physics.kinematics.v", "v", new Dictionary<string,double> { ["s"]=100, ["t"]=20 });
Console.WriteLine(v);
