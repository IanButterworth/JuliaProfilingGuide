+++
group = "waiting"
order = 1
ask = ["wait"]
name = "@profile_walltime"
kind = "builtin"
url = "https://docs.julialang.org/en/v1/manual/profile/#Wall-time-Profiler"
os = ["linux", "mac"]
line = "Samples tasks whether or not they are running, so waiting becomes visible."
good = ["The only sampler here that shows what blocked tasks are waiting for", "Works with the usual viewers"]
bad = ["Crashed or hung in many of our runs on Julia 1.13 and later", "Waiting tasks outnumber working ones, so the real work looks small", "Needs Julia 1.12 or later; not available on Windows"]
instead = [["tasks", "you only need to know how long one task waited"], ["tracy", "you need the order of events"]]
can = "names lines waiting share ssh"
cost = "Low"
tested = "yes"
problem = "Wall-time-profiler-crashes"
start = '''
using Profile, PProf
Profile.clear()
Profile.init(n = 10^7, delay = 0.01)
Profile.@profile_walltime main()
pprof()
'''
shot = ["wait_wall.png", "Most tasks are waiting in `take!`. A CPU profile of the same program shows only the busy producer. From the Julia manual (MIT licence).", "Wall-time profile in pprof, dominated by take! on a channel"]
+++

Very short tasks may show up as `failed_to_sample_task_fun`.

![CPU profile of the same program, dominated by busywait](img/wait_cpu.png "The same program in an ordinary CPU profile: only the busy producer is there. From the Julia manual (MIT licence).")
