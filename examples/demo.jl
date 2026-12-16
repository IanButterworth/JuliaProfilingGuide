# The workload profiled throughout the guide. Each stage has a different problem,
# so each kind of profiler has something to find.
module Demo

using Statistics

struct Config
    scale            # no type annotation: every use is a dynamic dispatch
    window::Int
end

# Allocates: `xs[lo:hi]` copies a slice for every element.
function smooth(xs, window)
    out = similar(xs)
    for i in eachindex(xs)
        lo, hi = max(1, i - window), min(length(xs), i + window)
        out[i] = mean(xs[lo:hi])
    end
    return out
end

# Type-unstable: `cfg.scale` could be anything.
function score(xs, cfg)
    total = 0.0
    for x in xs
        total += cfg.scale * x
    end
    return total
end

# Honest work: the time goes to sorting.
rank(xs) = sort(xs; by = abs, rev = true)

# Builds a string for every element.
function histogram(xs)
    counts = Dict{String,Int}()
    for x in xs
        key = string(round(x; digits = 1))
        counts[key] = get(counts, key, 0) + 1
    end
    return counts
end

function pipeline(n; cfg = Config(2.0, 25))
    xs = randn(n)
    ys = smooth(xs, cfg.window)
    s = score(ys, cfg)
    r = rank(ys)
    h = histogram(r)
    return s, length(h)
end

end # module

using .Demo: pipeline
