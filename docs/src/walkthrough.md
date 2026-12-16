# Walkthrough: 20 ms to 8 ms

The [demo program](https://github.com/IanButterworth/JuliaProfilingGuide/blob/main/examples/demo.jl)
smooths some random numbers, adds them up, sorts them, and counts them by rounded value.

Here is its profile. Switch on the fixes, and watch the time go away. The rest of this page shows how to find them.

```@raw html
<div id="lab"><p>This part needs JavaScript. The steps below show the same thing.</p></div>
<script src="../assets/lab-data.js"></script><script src="../assets/lab-view.js"></script>
```

Every combination was run and profiled for real. The width of the picture is the run time, so a narrower picture is a
faster program. Red is dynamic dispatch and yellow is garbage collection.

```julia
include("examples/demo.jl")
pipeline(1000)                # compile it first
```

## 1. Is there a problem?

```julia-repl
julia> @time pipeline(200_000);
  0.023115 seconds (1.60 M allocations: 189.227 MiB, 17.87% gc time)
```

Yes. That is eight allocations for every element, and 18% of the time goes to collecting them.

## 2. Where is the time?

```julia-repl
julia> using Profile, PProf

julia> @profile for _ in 1:30 pipeline(200_000) end

julia> pprof(from_c = false)
```

PProf's **source** view puts the samples next to the code. The two columns are the samples on the line
itself, and the samples including everything it called.

```@raw html
<figure class="shot"><img src="../assets/img/pprof_source.png" alt="PProf source view. Line 17 of smooth has 178 samples, line 38 of histogram has 175." loading="lazy">
<figcaption>Two lines stand out: the slice in <code>smooth</code> and the string in <code>histogram</code>.</figcaption></figure>
```

## 3. What is allocating?

```julia-repl
julia> Profile.Allocs.@profile sample_rate = 0.01 pipeline(200_000)

julia> PProf.Allocs.pprof()
```

```@raw html
<figure class="shot"><img src="../assets/img/pprof_allocs.png" alt="Allocation flame graph by size: smooth is about half, histogram just under half, and score a small part." loading="lazy">
<figcaption>Allocated bytes. <code>smooth</code> is half of them, through <code>getindex</code>. Most of the rest is <code>histogram</code>, through <code>string</code>.</figcaption></figure>
```

**Fix `smooth`.** `xs[lo:hi]` copies. A view doesn't:

```julia
out[i] = mean(@view xs[lo:hi])
```

**Fix `histogram`.** The string is only a dictionary key, and a `Float64` can be one:

```julia
counts = Dict{Float64,Int}()
key = round(x; digits = 1)
```

## 4. Why is `score` red?

`score` is only a loop and a sum, yet it allocates for every element. JET explains it without running
anything:

```julia-repl
julia> using JET

julia> @report_opt Demo.score(rand(3), Demo.Config(2.0, 1))
═════ 2 possible errors found ═════
┌ score(xs::Vector{Float64}, cfg::Main.Demo.Config) @ Main.Demo examples/demo.jl:26
│ runtime dispatch detected: (%39::Any Main.Demo.:* %36::Float64)::Any
└────────────────────
┌ score(xs::Vector{Float64}, cfg::Main.Demo.Config) @ Main.Demo examples/demo.jl:26
│ runtime dispatch detected: (%38::Any Main.Demo.:+ %40::Any)::Any
└────────────────────
```

`cfg.scale` is `Any`, because the struct didn't give the field a type. A type parameter fixes it:

```julia
struct Config{T<:Real}
    scale::T
    window::Int
end
```

## 5. Did it work?

```julia-repl
julia> using Chairmarks

julia> @b pipeline(200_000), DemoFixed.pipeline(200_000)
```

| Version | Time | Allocations | Memory |
|:--|--:|--:|--:|
| Original | 19.9 ms | 1,600,020 | 189 MiB |
| + view in `smooth` | 17.8 ms | 1,200,020 | 98 MiB |
| + number keys in `histogram` | 10.7 ms | 600,020 | 15 MiB |
| + typed `Config` | 7.6 ms | 19 | 6 MiB |

Fastest of many runs, Julia 1.13.5 on an Apple M5 Pro. The same measurement repeated straight afterwards
agreed within 7%.

Halving the memory in the first step saved only 11% of the time. Allocation counts are a good clue, but only
timing tells you what a fix is worth.

## 6. Stop when it's honest work

What is left is mostly sorting and averaging, which is the job. To go further you need a better algorithm,
such as a running sum in place of `mean` over each window. No profiler will suggest that.
