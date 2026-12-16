+++
group = "time"
order = 14
ask = ["live", "leak"]
name = "jtop"
kind = "package"
url = "https://github.com/IanButterworth/ProcessMonitor.jl"
os = ["linux", "mac"]
line = "CPU and memory of a process and its children. Part of ProcessMonitor.jl."
good = ["Answers the first question: is it even busy?", "Includes worker processes", "Usable from code as well"]
bad = ["No idea which function is running"]
instead = [["signal", "it is busy, and you want to know with what"], ["walltime", "it isn't busy, and you want to know why"]]
can = "live ssh"
cost = "Very low"
tested = "docs"
start = '''
pkg> app add ProcessMonitor       # installs `jtop`

using ProcessMonitor
s = CPUSampler(getpid(); recursive = true)
# ... work ...
cpu_percent(s)                    # 100 means one full core
'''
+++
