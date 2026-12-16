+++
group = "gpu"
order = 4
ask = ["gpu", "timeline"]
name = "Metal.@profile"
kind = "gpu"
url = "https://metal.juliagpu.org/stable/development/profiling/"
os = ["mac"]
line = "What the Apple GPU did. Works without Xcode."
good = ["Summary and timeline from the REPL", "With Xcode, shows the cost of each source line in a kernel"]
bad = ["Doesn't see work done by Apple's Performance Shaders"]
instead = [["instruments", "you want the CPU and GPU on one timeline"]]
can = "names timeline share ssh"
cost = "Low"
tested = "docs"
start = '''
Metal.@profile begin
    b .= a .+ 1f0
    c .= sqrt.(b)
end
'''
shot = ["metal.png", "A Julia kernel in Xcode, with the share of GPU time on each line. From the Metal.jl documentation (MIT licence).", "Xcode showing GPU time for each line of a Julia kernel"]
+++
