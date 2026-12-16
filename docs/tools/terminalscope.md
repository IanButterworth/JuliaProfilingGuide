+++
group = "time"
order = 6
ask = ["cpu", "alloc", "latency"]
name = "TerminalScope.jl"
kind = "package"
url = "https://github.com/ronisbr/TerminalScope.jl"
line = "A full-screen profiler that needs only a terminal."
good = ["Works over ssh", "One interface for CPU, allocations, inference, invalidations and types", "Source code beside the numbers"]
bad = ["New (August 2026), with many dependencies", "Its flame graph needs a terminal with Kitty or Sixel graphics"]
instead = [["profilecanvas", "you have a browser"], ["owntime", "a short printed list is enough"]]
can = "names lines allocs compile types ssh"
cost = "Low"
tested = "yes"
start = '''
using TerminalScope
@scope pipeline(200_000)              # CPU
@scope allocs pipeline(200_000)       # allocations
@scope inference pipeline(200_000)    # compiler, in a fresh session
@scope invalidations using SomePackage
@scope descend pipeline(200_000)      # types, like Cthulhu
'''
shot = ["terminalscope_allocs.png", "The demo's allocations, with bytes beside each line.", "TerminalScope allocation profile in a terminal"]
+++

![TerminalScope runtime profile with a flame graph](img/terminalscope.png "The CPU view, with the flame graph that some terminals can show. From its README (MIT licence).")
