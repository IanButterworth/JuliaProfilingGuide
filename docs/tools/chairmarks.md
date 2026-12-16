+++
group = "change"
order = 1
ask = ["bench"]
name = "Chairmarks.jl"
kind = "package"
url = "https://github.com/LilithHafner/Chairmarks.jl"
line = "The same job in a tenth of a second."
good = ["Fast enough to use all the time", "Compares several versions, taking turns between them"]
bad = ["No histogram", "Fewer features for suites"]
instead = [["benchmarktools", "you need suites or distributions"]]
can = "allocs ssh"
cost = "Runs your code many times"
tested = "yes"
start = '''
julia> using Chairmarks

julia> @b pipeline(20_000), DemoFixed.pipeline(20_000)
(1.954 ms (160020 allocs: 18.932 MiB), 714.958 μs (16 allocs: 640.688 KiB))
'''
+++

| | Chairmarks | BenchmarkTools |
|:--|:--|:--|
| Default time per benchmark | 0.1 s | Up to 5 s |
| Globals | No `$` needed in its setup form | Interpolate with `$x`, or you measure the global lookup |
| Histogram | No | Yes |
| Suites and comparison | Basic | `BenchmarkGroup`, `judge` |
