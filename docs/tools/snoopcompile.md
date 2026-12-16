+++
group = "compile"
order = 3
ask = ["latency"]
name = "SnoopCompile.jl"
kind = "package"
url = "https://github.com/JuliaDebug/SnoopCompile.jl"
line = "Explains why code was compiled, and what to change."
good = ["The only tool here that gives the reason: inference triggers and invalidations", "Suggests fixes"]
bad = ["The hardest to learn", "Needs a fresh session for every measurement"]
instead = [["trace-compile", "you only need to know what was compiled"], ["terminalscope", "you want a simpler interface to the same data"]]
can = "names lines compile types counts"
cost = "Measures compilation, so not part of a normal run"
tested = "yes"
start = '''
using SnoopCompileCore                 # in a fresh session
tinf = @snoop_inference pipeline(1000)

using SnoopCompile, ProfileView        # only after collecting
ProfileView.view(flamegraph(tinf))
itrigs = inference_triggers(tinf)      # what started each separate inference
suggest.(itrigs)
'''
shot = ["inference.png", "Width is **inference** time. `sort` is the biggest part here, though only about 14% of the run time once compiled.", "Inference flame graph of the demo"]
+++

## Invalidations

Loading a package can define methods that make already compiled code out of date. It is then compiled again.

```julia
using SnoopCompileCore
invs = @snoop_invalidations using SomePackage
using SnoopCompile
trees = invalidation_trees(invs)       # the worst are last
```

Start with [its tutorials](https://juliadebug.github.io/SnoopCompile.jl/stable/).
