+++
group = "time"
order = 4
ask = ["cpu"]
name = "Profile"
kind = "builtin"
url = "https://docs.julialang.org/en/v1/manual/profile/"
line = "The sampling profiler in the standard library. Most viewers here draw its data."
good = ["Already installed, on every platform", "Names every Julia function with its line, including inlined calls", "Low overhead"]
bad = ["The text report is hard to read for deep programs", "Can't see blocked tasks, startup, or other processes", "One user at a time: it can't run alongside LiveCodeMap"]
instead = [["profilecanvas", "you want a picture instead of text"], ["walltime", "the program spends its time waiting"], ["perf", "the time is inside C code, on Linux"]]
can = "names lines ssh share"
partly = "ccode types"
cost = "Low. One sample per millisecond, or per 10 ms on Windows"
tested = "yes"
start = '''
using Profile
pipeline(1000)                        # compile first
Profile.clear()
@profile for _ in 1:30 pipeline(200_000) end
Profile.print(mincount = 45, noisefloor = 2)
'''
shot = ["profile_print.png", "The demo as a text tree. The number before each file counts samples in that line and everything it called.", "Profile.print output in a terminal"]
+++

## Useful options

| Call | Why |
|:--|:--|
| `Profile.print(format = :flat, sortedby = :count)` | A ranking in place of a tree |
| `Profile.print(C = true)` | Include the runtime and C libraries. Use it when the time seems to vanish |
| `Profile.print(groupby = [:thread, :task])` | Split by thread and task |
| `Profile.print(mincount = 20, noisefloor = 2.0, maxdepth = 30)` | Hide the small stuff |
| `Profile.init(n = 10^8, delay = 0.0005)` | A bigger buffer and faster sampling |

To save a full-width report:

```julia
open("profile.txt", "w") do io
    Profile.print(IOContext(io, :displaysize => (200, 400)))
end
```

To look at a profile later or on another computer, save the data along with its line information:

```julia
using Serialization
serialize("run.jlprof", Profile.retrieve())

data, lidict = deserialize("run.jlprof")        # same Julia version
Profile.print(data, lidict)
```
