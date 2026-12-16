+++
group = "native"
order = 11
ask = ["counters"]
name = "PAPI.jl"
kind = "gpu"
url = "https://github.com/JuliaPerf/PAPI.jl"
os = ["linux"]
line = "Counters through PAPI, a library common on clusters."
good = ["Works where PAPI is what the site supports"]
bad = ["Has its own @profile, which is not the one from Profile"]
instead = [["linuxperf", "it's your own machine"]]
can = "counts ssh"
cost = "None"
tested = "docs"
+++
