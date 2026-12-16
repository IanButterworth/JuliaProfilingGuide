+++
group = "native"
order = 8
ask = ["cpu", "wait"]
name = "Windows Performance Analyzer"
kind = "native"
url = "https://learn.microsoft.com/windows-hardware/test/wpt/"
os = ["win"]
setup = 3
line = "System-wide recordings on Windows: CPU, disk and waiting."
good = ["Shows what the whole system was doing", "Good for finding what a program waits for"]
bad = ["No names for functions compiled in your session", "Hard to learn", "We haven't tested it"]
instead = [["profile", "the time is in Julia code: it works well on Windows"], ["samply", "you want something simpler"]]
can = "ccode waiting timeline live share"
cost = "Low"
tested = "docs"
+++

Record with Windows Performance Recorder, then open the trace here. If you have used it with Julia, [please tell us how it went](https://github.com/IanButterworth/JuliaProfilingGuide/issues).

Julia's own profiler works on Windows too, with 10 ms between samples, and so do most of the viewers. What is missing there is the [signal-triggered profile](t:signal), and names for JIT code in native tools.
