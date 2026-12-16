+++
group = "time"
order = 11
ask = ["cpu", "alloc"]
name = "TimerOutputs.jl"
kind = "package"
url = "https://github.com/KristofferC/TimerOutputs.jl"
line = "Label the stages of your program and get a table."
good = ["Anyone can read the result", "Exact times, counts and allocations", "Stays comparable from run to run, so it's good in logs"]
bad = ["You only see what you label", "In a hot loop, the timer becomes part of the result"]
instead = [["profilecanvas", "you don't know yet which stages matter"], ["tracy", "you need to see when, across threads"]]
can = "allocs counts share ssh"
cost = "Well under a microsecond per label"
tested = "yes"
code = true
start = '''
using TimerOutputs
const to = TimerOutput()

@timeit to "smooth" ys = smooth(xs, window)
@timeit to "rank"   r  = rank(ys)
show(to)
'''
+++

The demo with a label on each stage, after 50 runs:

```text
 Section       ncalls    time    %tot     avg      alloc    %tot      avg
──────────────────────────────────────────────────────────────────────────
 pipeline          50   1.43s  100.0%  28.5ms    9.24GiB  100.0%   189MiB
 ├─ histogram      50   613ms   43.0%  12.3ms    4.02GiB   43.5%  82.4MiB
 ├─ smooth         50   451ms   31.6%  9.02ms    4.54GiB   49.2%  93.1MiB
 ├─ rank           50   186ms   13.0%  3.71ms     153MiB    1.6%  3.06MiB
 ├─ score          50   164ms   11.5%  3.27ms     458MiB    4.8%  9.16MiB
 └─ randn          50  12.9ms    0.9%   258μs    76.6MiB    0.8%  1.53MiB
```

`@timeit_debug` sections cost nothing until you call `TimerOutputs.enable_debug_timings(MyModule)`. [TimerOutputComparisons.jl](https://discourse.julialang.org/t/137197) plots several timers together, for scaling studies.
