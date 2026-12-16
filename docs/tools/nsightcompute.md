+++
group = "gpu"
order = 2
ask = ["gpu"]
name = "Nsight Compute"
kind = "gpu"
url = "https://developer.nvidia.com/nsight-compute"
os = ["linux", "win"]
setup = 3
line = "The inside of one NVIDIA GPU kernel."
good = ["The most detail you can get about a kernel on an NVIDIA GPU"]
bad = ["A separate, large program to install", "Runs each kernel many times"]
instead = [["cuda", "you want a first look, from the REPL"], ["nsight", "you need the whole program, CPU included"]]
can = "counts share"
partly = "names"
cost = "High"
tested = "docs"
start = '''
$ ncu --mode=launch julia        # then attach from the Nsight Compute window
'''
+++
