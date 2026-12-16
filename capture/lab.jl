# Profiles and times the demo with every combination of its three fixes, for the site's lab page.
# Usage: julia --project=capture capture/lab.jl site/data/lab.json
using Profile, FlameGraphs, Chairmarks

const FIXES = (
    view   = "mean(xs[lo:hi])" => "mean(@view xs[lo:hi])",
    number = ("Dict{String,Int}()" => "Dict{Float64,Int}()",
              "string(round(x; digits = 1))" => "round(x; digits = 1)"),
    typed  = ("struct Config\n" => "struct Config{T<:Real}\n",
              r"    scale  .*" => "    scale::T"),
)
const SRC = read(joinpath(@__DIR__, "../examples/demo.jl"), String)

function variant(on)
    src = SRC
    for (name, edits) in pairs(FIXES)
        on[name] || continue
        for e in (edits isa Pair ? (edits,) : edits)
            new = replace(src, e)
            new == src && error("fix $name no longer matches the demo")
            src = new
        end
    end
    m = Module()
    Core.eval(m, :(include(s, f) = Base.include_string($m, s, f)))
    Base.include_string(m, src, "demo.jl")
    return Base.invokelatest(() -> m.Demo.pipeline)
end

# Nested `[name, line, samples, flags, children]`; flags: 1 = dynamic dispatch, 2 = garbage collection.
function tree(node, minwidth)
    d = node.data
    kids = [tree(c, minwidth) for c in node if length(c.data.span) >= minwidth]
    return Any[string(d.sf.func), basename(string(d.sf.file)) * ":" * string(d.sf.line),
               length(d.span), Int(d.status & 0x03), kids]
end
find(node, f) = node.data.sf.func === f ? node :
    (for c in node; r = find(c, f); r === nothing || return r; end; nothing)

json(x::AbstractString) = repr(x)
json(x::Number) = string(x)
json(x::Union{Vector,Tuple}) = "[" * join(map(json, x), ",") * "]"
json(x::AbstractDict) = "{" * join((json(k) * ":" * json(v) for (k, v) in x), ",") * "}"

combos = [(view = a, number = b, typed = c) for a in (false, true), b in (false, true), c in (false, true)][:]
fs = map(variant, combos)
foreach(f -> f(1000), fs)
best = fill(Inf, 8); stats = Vector{Any}(undef, 8)
for round in 1:4, i in (isodd(round) ? (1:8) : (8:-1:1))
    b = @b fs[i](200_000) seconds = 1
    stats[i] = b
    best[i] = min(best[i], b.time)
    round > 2 && println(combos[i], " ", round, " ", b)
end
out = Dict{String,Any}()
for i in 1:8
    Profile.clear(); Profile.init(n = 10^7, delay = 0.0005)
    f = fs[i]
    reps = ceil(Int, 1.2 / best[i])
    @profile for _ in 1:reps; f(200_000) end
    g = find(flamegraph(), :pipeline)
    n = length(g.data.span)
    key = join(Int.(values(combos[i])))
    out[key] = Dict("ms" => round(best[i] * 1e3; digits = 1), "allocs" => round(Int, stats[i].allocs),
                    "mib" => round(stats[i].bytes / 2^20; digits = 1), "tree" => tree(g, max(2, n ÷ 250)))
end
mkpath(dirname(ARGS[1])); write(ARGS[1], json(out))
println(filesize(ARGS[1]) ÷ 1024, " KiB")
