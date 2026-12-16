+++
group = "native"
order = 13
ask = ["counters", "static"]
name = "MCAnalyzer.jl"
kind = "gpu"
url = "https://github.com/JuliaPerf/MCAnalyzer.jl"
line = "Asks LLVM how fast a loop could run."
good = ["Gives you an upper limit to aim for", "Doesn't need the target processor"]
bad = ["Assumes all data is in cache", "Only for small loops"]
instead = [["linuxperf", "you want to measure, not predict"]]
can = "ssh"
cost = "Doesn't run your code"
tested = "docs"
code = true
+++

[uiCA](https://uica.uops.info/) does the same on the web for assembly you paste in from `@code_native`. SIMD experts on Discourse [tend to recommend it](https://discourse.julialang.org/t/100640).
