+++
group = "native"
order = 3
ask = ["cpu", "timeline", "counters", "leak", "wait"]
name = "Instruments"
kind = "native"
url = "https://developer.apple.com/tutorials/instruments"
os = ["mac"]
setup = 2
line = "Apple's profiler, part of Xcode."
good = ["Threads, blocking and energy use in one place", "Reaches Apple's performance counters", "Names the runtime, GC, LLVM and Base"]
bad = ["Your own functions have no names", "Needs Xcode, a very large download"]
instead = [["profile", "the time is in your own Julia code"], ["samply", "you want something lighter"]]
can = "ccode waiting timeline live compile share"
cost = "Low"
tested = "yes"
start = '''
$ JULIA=$(julia -e 'print(joinpath(Sys.BINDIR, "julia"))')
$ xcrun xctrace record --template 'Time Profiler' --output run.trace --launch -- "$JULIA" script.jl
$ open run.trace
'''
shot = ["os_signpost.png", "With a source build that has `WITH_APPLE_OSLOG := 1`, Julia reports its own phases too. From the Julia documentation (MIT licence).", "Instruments timeline with Julia's inference, LLVM and loading tracks"]
+++
