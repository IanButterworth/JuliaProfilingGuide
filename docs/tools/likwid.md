+++
group = "native"
order = 10
ask = ["counters"]
name = "LIKWID.jl"
kind = "gpu"
url = "https://github.com/JuliaPerf/LIKWID.jl"
os = ["linux"]
setup = 3
line = "Finished metrics: memory bandwidth, FLOP rate and energy, for each core."
good = ["The tool for \"why don't more threads help?\"", "Metrics, not raw events"]
bad = ["Needs LIKWID installed, and often an administrator on clusters"]
instead = [["linuxperf", "you can't install LIKWID"]]
can = "counts ssh"
cost = "None"
tested = "docs"
start = '''
using LIKWID
metrics, events = @perfmon "FLOPS_DP" daxpy!(z, a, x, y)
'''
+++

If the bandwidth is at the machine's limit, more threads can't help. [STREAMBenchmark.jl](https://github.com/JuliaPerf/STREAMBenchmark.jl) measures that limit. Pin your threads while you measure, with [ThreadPinning.jl](https://github.com/carstenbauer/ThreadPinning.jl).
