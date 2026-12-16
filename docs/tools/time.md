+++
group = "time"
order = 5
ask = ["cpu", "alloc", "latency"]
name = "@time"
kind = "builtin"
url = "https://docs.julialang.org/en/v1/base/base/#Base.@time"
line = "Time, allocations, GC and compilation for one expression."
good = ["Nothing to install, nothing to learn", "Tells you which kind of problem you have: GC, compilation or plain slowness"]
bad = ["Says how long, never where", "Runs once, so anything under a few milliseconds is noisy"]
instead = [["chairmarks", "the code is fast and you need a number you can trust"], ["profilecanvas", "you want to know where the time goes"]]
can = "allocs compile ssh"
cost = "None"
tested = "yes"
start = '''
julia> @time pipeline(200_000);
  0.023115 seconds (1.60 M allocations: 189.227 MiB, 17.87% gc time)
'''
+++

Run it twice: the first call includes compilation.

## Reading the line

| You see | Go to |
|:--|:--|
| `% compilation time` on the second run too | [@trace_compile](t:trace-compile) |
| `% gc time` above about 10% | [Profile.Allocs](t:allocs) |
| `lock conflicts` | [@lock_conflicts](t:locks) |
| None of these | [A flame graph](t:profilecanvas) |

## Relatives

`@timev` adds detail. `@showtime` prints the expression too. `@elapsed`, `@allocated` and `@allocations` return one number each, and `@timed` returns everything as a named tuple.
