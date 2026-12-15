"""Run Blender and log wall time and peak Windows process working set."""
import json
import subprocess
import sys
import time
from pathlib import Path

import psutil


def main():
    log_path = Path(sys.argv[1])
    command = sys.argv[2:]
    start = time.perf_counter()
    peak = 0
    with log_path.open("w", encoding="utf-8") as log:
        process = subprocess.Popen(command, stdout=log, stderr=subprocess.STDOUT)
        observed = psutil.Process(process.pid)
        while process.poll() is None:
            try:
                memory = observed.memory_info()
                peak = max(peak, getattr(memory, "peak_wset", memory.rss))
            except psutil.NoSuchProcess:
                pass
            time.sleep(.25)
    metrics = {"wall_seconds": round(time.perf_counter() - start, 3),
               "peak_process_working_set_bytes": peak,
               "exit_code": process.returncode}
    log_path.with_suffix(".json").write_text(json.dumps(metrics, indent=2), encoding="utf-8")
    print(metrics, flush=True)
    sys.exit(process.returncode)


if __name__ == "__main__":
    main()
