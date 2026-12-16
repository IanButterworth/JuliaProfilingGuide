+++
group = "compile"
order = 1
ask = ["latency"]
name = "@trace_compile"
kind = "builtin"
url = "https://docs.julialang.org/en/v1/manual/command-line-interface/"
line = "Lists every method as it gets compiled, and how long it took."
good = ["No setup", "The output is valid precompile statements", "Recompiled methods are in yellow, which points to invalidation"]
bad = ["Says what was compiled, not why", "Long output for big packages"]
instead = [["snoopcompile", "you need to know why it was compiled"], ["livecodemap", "you want to watch it happen, with the trigger"]]
can = "names counts compile timeline ssh share"
cost = "Low"
tested = "yes"
start = '''
$ julia --trace-compile=stderr --trace-compile-timing script.jl
#=    3.5 ms =# precompile(Tuple{Type{Demo.Config}, Float64, Int64})
#=    3.3 ms =# precompile(Tuple{typeof(Base.getproperty), Demo.Config, Symbol})
#=  266.5 ms =# precompile(Tuple{typeof(Demo.pipeline), Int64})
'''
+++

For one expression, on Julia 1.12 and later:

```julia
@trace_compile pipeline(1000)
@trace_dispatch pipeline(1000)     # calls that needed dynamic dispatch
```

The usual fix is a [PrecompileTools.jl](https://github.com/JuliaLang/PrecompileTools.jl) workload in the package.
