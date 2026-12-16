+++
group = "change"
order = 4
ask = ["bench", "alloc"]
name = "PerfChecker.jl"
kind = "package"
url = "https://github.com/Mirage-Interactive-Fr/PerfChecker.jl"
line = "Compares speed and allocations across released versions."
good = ["Answers \"which version got slower?\"", "Has a VS Code extension", "Helps prepare commands for perf, VTune and others"]
bad = ["Version 1 is recent"]
instead = [["airspeedvelocity", "you want to compare commits"]]
can = "allocs share ssh"
cost = "A separate job"
tested = "docs"
+++

More in [its announcement](https://discourse.julialang.org/t/114897).
