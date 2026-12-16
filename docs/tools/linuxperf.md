+++
group = "native"
order = 10
ask = ["counters"]
name = "LinuxPerf.jl"
kind = "gpu"
url = "https://github.com/JuliaPerf/LinuxPerf.jl"
os = ["linux"]
line = "Hardware counters for one expression."
good = ["Quick, pure Julia, no extra software", "Tells waiting for memory from doing too much work"]
bad = ["Which events exist depends on the processor; virtual machines often have none", "A number for the whole expression, not for each line"]
instead = [["likwid", "you need memory bandwidth or FLOP rates"], ["perf", "you want counters for each function"]]
can = "counts ssh"
cost = "None"
tested = "yes"
start = '''
julia> using LinuxPerf

julia> @pstats pipeline(200_000)
┌ cpu-cycles               2.17e+08  100.0%  #  4.8 cycles per ns
└ stalled-cycles-frontend  3.90e+06  100.0%  #  1.8% of cycles
┌ instructions             6.18e+08  100.0%  #  2.8 insns per cycle
│ branch-instructions      8.89e+07  100.0%  # 14.4% of insns
└ branch-misses            5.25e+05  100.0%  #  0.6% of branch insns
┌ task-clock               4.56e+07  100.0%  # 45.6 ms
└ page-faults              5.02e+02  100.0%
'''
+++

| You see | It suggests |
|:--|:--|
| Under 1 instruction per cycle | Waiting, usually for memory. Check cache misses and access order |
| 2 to 4 per cycle, still slow | Too many instructions. Vectorize, or do less |
| More than a few % of branches missed | Unpredictable `if`s. Try `ifelse`, or sort the data |
| Many page faults | Fresh memory. Reuse your buffers |

The demo runs at 2.8: the processor is busy, but with the wrong work. If a percentage is below 100%, the counters were taking turns and the number is an estimate. It needs `kernel.perf_event_paranoid` at 2 or lower.
