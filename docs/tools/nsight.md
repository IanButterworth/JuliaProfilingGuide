+++
group = "gpu"
order = 2
ask = ["gpu", "timeline"]
name = "Nsight Systems / Compute"
kind = "gpu"
url = "https://developer.nvidia.com/nsight-systems"
os = ["linux", "win"]
setup = 3
line = "NVIDIA's own tools. Systems for the whole application, Compute for one kernel."
good = ["The most detail you can get about an NVIDIA GPU", "Systems also works for CPU and MPI programs"]
bad = ["Separate, large programs to install", "Compute runs each kernel many times"]
instead = [["cuda", "you want a first look, from the REPL"]]
can = "ccode timeline waiting counts share"
partly = "names"
cost = "Low for Systems, high for Compute"
tested = "docs"
start = '''
$ nsys launch julia              # then CUDA.@profile external=true in the session
$ ncu --mode=launch julia        # then attach from the Nsight Compute window
'''
+++

Add [NVTX](t:nvtx) ranges to find your own phases on the timeline. For MPI:

```bash
nsys profile --trace=nvtx,mpi --mpi-impl=openmpi mpiexec -n 2 julia --project script.jl
```
