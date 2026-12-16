+++
group = "time"
order = 12
ask = ["cpu", "live"]
name = "Ctrl-T / SIGUSR1"
kind = "builtin"
url = "https://docs.julialang.org/en/v1/stdlib/Profile/#Triggered-During-Execution"
os = ["linux", "mac"]
line = "Ask a running Julia process what it is doing, with no preparation."
good = ["The fastest answer to \"what is it stuck on?\"", "The stack appears at once, even in a tight loop"]
bad = ["The profile report waits for a point where Julia can switch tasks, so a loop that never yields prints it only at the end", "Not available on Windows"]
instead = [["sample", "Julia doesn't respond at all, on macOS"], ["endpoints", "you run a service and want this over HTTP"]]
can = "names lines live ssh"
cost = "One second of profiling"
tested = "yes"
start = '''
$ kill -USR1 $PID     # Linux
$ kill -INFO $PID     # macOS, or press Ctrl-T in its terminal
'''
+++

```text
======================================================================================
Information request received. A stacktrace will print followed by a 1.0 second profile.
--trace-compile is enabled during profile collection.
======================================================================================
...
string at ./ryu/Ryu.jl:123
histogram at examples/demo.jl:38
#pipeline#1 at examples/demo.jl:49 [inlined]
```

`Profile.set_peek_duration(5.0)` makes it longer. With `JULIA_PROFILE_PEEK_HEAP_SNAPSHOT=1` you get a heap snapshot as well.
