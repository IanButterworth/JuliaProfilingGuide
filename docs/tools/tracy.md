+++
group = "waiting"
order = 5
ask = ["timeline", "live"]
name = "Tracy"
kind = "package"
url = "https://github.com/topolarity/Tracy.jl"
line = "A live timeline of labelled zones, to the nanosecond."
good = ["The best view of the order of events across threads", "Live, and fast with millions of events", "With a custom Julia build it shows the compiler and GC at work"]
bad = ["Your zones need code changes, and the runtime's need a source build", "The viewer and client versions must match", "Julia functions are mostly unnamed in its own stack samples"]
instead = [["perfetto", "you don't want to change your code"], ["timeroutputs", "totals are enough"]]
can = "timeline live counts share"
partly = "waiting compile"
cost = "Nanoseconds per zone"
tested = "docs"
code = true
start = '''
using Tracy, TracyProfiler_jll
run(TracyProfiler_jll.tracy(); wait = false)     # the viewer; click Connect

@tracepoint "smooth" ys = smooth(xs, window)
@tracepoint function rank(xs)
    sort(xs; by = abs, rev = true)
end
'''
shot = ["tracy.png", "Julia's own zones for loading, inference and code generation. From the Julia documentation (MIT licence).", "Tracy timeline with Julia runtime zones above a statistics table"]
+++

To record without a window: ``run(`$(TracyProfiler_jll.capture()) -o run.tracy`)``.

## Julia's internals

The runtime has zones for inference, code generation, GC and loading. They need a source build with `WITH_TRACY=1` in `Make.user`. Then:

```bash
JULIA_WAIT_FOR_TRACY=1 ./julia script.jl
```

You can open a `.tracy` file in a browser with [this experimental viewer](https://maleadt.github.io/trace-viewer/).
