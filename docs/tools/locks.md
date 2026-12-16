+++
group = "waiting"
order = 3
ask = ["wait"]
name = "@lock_conflicts"
kind = "builtin"
url = "https://docs.julialang.org/en/v1/base/base/#Base.@lock_conflicts"
line = "Counts how often a lock made somebody wait."
good = ["One number, in seconds", "@time reports it too when it isn't zero"]
bad = ["Doesn't say which lock", "Only counts ReentrantLock"]
instead = [["walltime", "you need to find which lock it is"], ["tracy", "you want to see threads queue up over time"]]
can = "waiting counts ssh"
cost = "None"
tested = "yes"
start = '''
julia> Base.@lock_conflicts begin
           Threads.@threads for i in 1:100
               lock(() -> sleep(0.0001), l)
           end
       end
3
'''
+++
