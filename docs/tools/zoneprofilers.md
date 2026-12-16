+++
group = "waiting"
order = 6
ask = ["timeline"]
name = "ZoneProfilers.jl"
kind = "package"
url = "https://github.com/nhz2/ZoneProfilers.jl"
line = "Tracy zones through a profiler you pass as an argument."
good = ["Compiles away completely when you pass NullProfiler()"]
bad = ["A work in progress, say its authors", "You pass the profiler through every function", "Can't be used with a WITH_TRACY=1 build of Julia"]
instead = [["tracy", "you want the common option"]]
can = "timeline live counts"
cost = "Zero when off"
tested = "docs"
code = true
+++
