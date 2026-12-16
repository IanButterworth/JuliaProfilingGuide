+++
group = "gpu"
order = 5
ask = ["gpu", "timeline"]
name = "rocprofv3"
kind = "gpu"
url = "https://amdgpu.juliagpu.org/stable/tutorials/profiling"
os = ["linux"]
setup = 3
line = "AMD's GPU tracer, for AMDGPU.jl."
good = ["Shows gaps between kernels, which reveal needless synchronization", "Opens in Perfetto"]
bad = ["Command line only, with many options", "Comes with ROCm, not with the package"]
instead = []
can = "timeline counts share ssh"
partly = "names"
cost = "Low"
tested = "docs"
start = '''
$ ENABLE_JITPROFILING=1 rocprofv3 --output-directory ./profiling --output-format pftrace \
    --hip-trace --hsa-trace --kernel-trace -- julia script.jl
'''
+++
