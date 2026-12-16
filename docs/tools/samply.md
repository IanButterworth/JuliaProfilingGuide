+++
group = "native"
order = 2
ask = ["cpu", "timeline"]
name = "samply"
kind = "native"
url = "https://github.com/mstange/samply"
setup = 2
line = "Whole-process profiles in the Firefox Profiler."
good = ["The nicest view of a whole process: Julia, C and BLAS together, with a timeline", "One command", "Opens perf's data files too"]
bad = ["On macOS, functions compiled in your session show up as hex addresses", "Safari can't load the local profiles"]
instead = [["profile", "you are on macOS and the time is in Julia code"], ["perf", "you need counters or a text report"]]
can = "ccode timeline compile share"
partly = "names waiting"
cost = "Low"
tested = "yes"
start = '''
$ cargo install --locked samply          # or the installer in its README
$ ENABLE_JITPROFILING=1 samply record julia script.jl
'''
shot = ["samply_flame.png", "The demo on Linux. Purple is code compiled in this session. Yellow is Base and the runtime. The towers on top of `smooth` are the GC.", "Firefox Profiler flame graph of the demo"]
+++

Use the real `julia` and not the juliaup launcher, to keep the launcher out of your profile. Find it with `julia -e 'println(joinpath(Sys.BINDIR, "julia"))'`.

![Firefox Profiler inverted call tree](img/samply.png "Tick Invert call stack to rank functions by self time.")

## If it says `mmap failed`

We got this on a 32-thread Linux computer. Either raise the limit with `sudo sysctl kernel.perf_event_mlock_kb=2048`, or use fewer CPUs: `taskset -c 0 samply record ...`.

Your data stays on your computer unless you choose to upload it. We haven't tried it on Windows.
