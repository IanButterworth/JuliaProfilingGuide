+++
group = "gpu"
order = 6
ask = ["gpu"]
name = "oneAPI.@profile"
kind = "gpu"
url = "https://github.com/JuliaGPU/oneAPI.jl"
os = ["linux"]
line = "What the Intel GPU did."
good = ["Built into oneAPI.jl", "Includes work submitted by libraries such as oneMKL"]
bad = ["Newer and less detailed than the CUDA one"]
instead = [["vtune", "you need the whole application"]]
can = "names timeline ssh"
cost = "Low"
tested = "docs"
start = '''
oneAPI.@profile begin
    c = a * a
    copyto!(b, c)
end
'''
+++
