# `demo.jl` after the fixes made in the walkthrough.
module DemoFixed

using Statistics

struct Config{T<:Real}
    scale::T
    window::Int
end

function smooth(xs, window)
    out = similar(xs)
    for i in eachindex(xs)
        lo, hi = max(1, i - window), min(length(xs), i + window)
        out[i] = mean(@view xs[lo:hi])
    end
    return out
end

function score(xs, cfg)
    total = 0.0
    for x in xs
        total += cfg.scale * x
    end
    return total
end

rank(xs) = sort(xs; by = abs, rev = true)

function histogram(xs)
    counts = Dict{Float64,Int}()
    for x in xs
        key = round(x; digits = 1)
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
