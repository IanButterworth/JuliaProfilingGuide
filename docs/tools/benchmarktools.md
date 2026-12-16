+++
group = "change"
order = 2
ask = ["bench"]
name = "BenchmarkTools.jl"
kind = "package"
url = "https://github.com/JuliaCI/BenchmarkTools.jl"
line = "Careful timing of small pieces of code."
good = ["Histogram, GC time and allocations", "Benchmark suites, with comparison between two runs"]
bad = ["Up to 5 seconds for each benchmark", "Forget the `$` and you measure a global variable lookup"]
instead = [["chairmarks", "you want an answer right away"], ["airspeedvelocity", "you want to compare commits"]]
can = "allocs share ssh"
cost = "Runs your code many times"
tested = "yes"
start = '''
julia> using BenchmarkTools

julia> @benchmark pipeline(20_000)
BenchmarkTools.Trial: 2282 samples with 1 evaluation per sample.
 Range (min … max):  1.940 ms …   3.246 ms  ┊ GC (min … max):  5.30% … 36.36%
 Time  (median):     2.173 ms               ┊ GC (median):     8.57%
 Memory estimate: 18.93 MiB, allocs estimate: 160017.
'''
+++
