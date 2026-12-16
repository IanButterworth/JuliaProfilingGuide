+++
group = "native"
order = 7
ask = ["timeline"]
name = "IntelITT.jl"
kind = "native"
url = "https://github.com/JuliaPerf/IntelITT.jl"
os = ["linux", "win"]
line = "Tells Intel VTune which part of your program to record."
good = ["Leaves warm-up and compilation out of the profile"]
bad = ["Only for VTune"]
instead = [["nvtx", "you use NVIDIA's tools"]]
can = "timeline"
cost = "Almost none"
tested = "docs"
setup = 3
code = true
start = '''
using IntelITT
warm_up()
IntelITT.@collect pipeline(200_000)      # start VTune paused
'''
+++
