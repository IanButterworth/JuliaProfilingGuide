+++
group = "time"
order = 7
ask = ["cpu", "latency", "live", "timeline"]
name = "LiveCodeMap.jl"
kind = "package"
url = "https://github.com/IanButterworth/LiveCodeMap.jl"
os = ["linux", "mac"]
line = "A live map of your session. Each method lights up as it runs or compiles."
good = ["Shows running code and compilation together, as they happen", "Names the call that caused each compilation", "Makes phases of a program obvious", "Can record a session and replay it"]
bad = ["Takes over the sampling profiler, so no @profile at the same time", "Rolling averages, not exact numbers", "Not registered yet, needs Julia 1.12, untested on Windows"]
instead = [["profilecanvas", "you want one fixed picture to study or share"], ["snoopcompile", "you want to dig into inference in detail"]]
can = "names compile timeline live"
partly = "ccode share"
cost = "1 to 3% in its own single-threaded test, and about 200 MiB of memory"
tested = "yes"
start = '''
pkg> add https://github.com/IanButterworth/LiveCodeMap.jl

# start with: julia -t auto,2
using LiveCodeMap
LiveCodeMap.start(open = true)       # http://127.0.0.1:7879
# ... work as usual ...
LiveCodeMap.stop()
'''
video = ["livecodemap.mp4", "LiveCodeMap running its own demo. Video and images from its repository (MIT licence)."]
+++

To watch a script from its first line, put `using LiveCodeMap; LiveCodeMap.start()` at the top. To record, use `julia -m LiveCodeMap --record FILE`.

![Lines drawn from a calling function to the methods it caused to be compiled](img/livecodemap_triggers.png "What caused this compilation? Hover a trigger to see all that was compiled because of it.")

![Zoomed in on sort.jl with a method's callers and time on a card](img/livecodemap_zoom.png "One method up close: its share of a thread, its callers, and where its time goes.")

![3D view in which busy methods stand up as towers](img/livecodemap_3d.png "In the 3D view busy methods rise as towers.")

The colours for running code, inference, LLVM and GC come from function and library names, so they are approximate. Julia 1.14 compiles in batches, so LLVM times per method are estimates there.
