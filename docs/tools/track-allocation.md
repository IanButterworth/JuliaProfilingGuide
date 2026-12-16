+++
group = "memory"
order = 6
ask = ["alloc"]
name = "--track-allocation"
kind = "builtin"
url = "https://docs.julialang.org/en/v1/manual/profile/#Line-by-Line-Allocation-Tracking"
line = "Exact bytes for every source line, written next to your files."
good = ["Exact, and it lands on the line", "Plain text output"]
bad = ["Changes how code is compiled, so it can report allocations that don't normally happen", "Slow", "Leaves .mem files all over your source tree"]
instead = [["allocs", "almost always: the manual recommends it over this"]]
can = "lines allocs share ssh"
cost = "High. Read the byte counts, never the time"
tested = "yes"
start = '''
$ julia --track-allocation=user

julia> include("demo.jl"); pipeline(1000)            # compile first
julia> using Profile; Profile.clear_malloc_data()    # forget what that allocated
julia> pipeline(200_000)
julia> exit()                                        # writes demo.jl.<pid>.mem
'''
+++

```text
        - function smooth(xs, window)
  1605696     out = similar(xs)
        0     for i in eachindex(xs)
        0         lo, hi = max(1, i - window), min(length(xs), i + window)
 95994560         out[i] = mean(xs[lo:hi])
        0     end
```

[Coverage.jl](https://github.com/JuliaCI/Coverage.jl) can collect the files: `using Coverage; analyze_malloc("src")`. From Julia 1.14, `--track-allocation=@path` limits it to the files you name.
