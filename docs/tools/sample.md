+++
group = "native"
order = 4
ask = ["cpu", "live"]
name = "sample"
kind = "native"
url = "https://keith.github.io/xcode-man-pages/sample.1.html"
os = ["mac"]
setup = 1
line = "A call tree of any running process, from a command that every Mac has."
good = ["Always installed", "Works when Julia itself no longer responds"]
bad = ["Your own functions appear as ???", "Text only"]
instead = [["signal", "Julia still responds: you get Julia names"]]
can = "ccode waiting live ssh"
cost = "Low"
tested = "yes"
start = '''
$ sample $PID 2
'''
+++
