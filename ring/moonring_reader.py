#!/usr/bin/env python3
"""MOONSHINE ring reader for a Mac or Windows terminal (backup to the ring reader page).
Reads beat intervals (RR) from a ring or strap over the standard Bluetooth Heart Rate service and saves a CSV that
MOONSHINE's SIGNAL > Import a file opens. Setup once:  python3 -m pip install bleak
  python3 moonring_reader.py --scan                 list nearby devices
  python3 moonring_reader.py --services "Ring"      show what a device named like "Ring" offers
  python3 moonring_reader.py "Ring" 120             read 120 seconds of beats and save the CSV
Close the ring's phone app first: a ring talks to one device at a time."""
import asyncio, sys, datetime
from bleak import BleakScanner, BleakClient
HRM = "00002a37-0000-1000-8000-00805f9b34fb"
async def find(name):
    for d in await BleakScanner.discover(timeout=8):
        if d.name and name.lower() in d.name.lower(): return d
    sys.exit(f'No device with "{name}" in its name. Run --scan and use part of the name it shows.')
async def main():
    a = sys.argv[1:]
    if not a or a[0] == "--scan":
        for d in await BleakScanner.discover(timeout=8): print(f"{d.address}  {d.name}")
        return
    if a[0] == "--services":
        d = await find(a[1])
        async with BleakClient(d) as c:
            for s in c.services:
                print("Service", s.uuid, s.description)
                for ch in s.characteristics: print("   ", ch.uuid, ",".join(ch.properties), ch.description)
        return
    name, secs = a[0], float(a[1]) if len(a) > 1 else 120.0
    d = await find(name); beats = []
    def on(_, data: bytearray):
        f = data[0]; i = 1; hr = int.from_bytes(data[i:i+2], "little") if f & 1 else data[i]; i += 2 if f & 1 else 1
        if f & 8: i += 2
        now = datetime.datetime.now().astimezone()
        if f & 16:
            while i + 1 < len(data):
                rr = round(int.from_bytes(data[i:i+2], "little") / 1024 * 1000); i += 2
                if 250 < rr < 2200: beats.append((now, rr))
        tot = sum(r for _, r in beats) / 1000
        print(f"\rpulse {hr:3d}  beats {len(beats):4d}  seconds {tot:5.0f}", end="", flush=True)
    async with BleakClient(d) as c:
        if not any(ch.uuid == HRM for s in c.services for ch in s.characteristics):
            sys.exit("\nThis device doesn't share the standard heart rate service. Run --services and send the list to Claude.")
        await c.start_notify(HRM, on); await asyncio.sleep(secs); await c.stop_notify(HRM)
    print()
    if not beats: sys.exit("No beat intervals came through: the device sends pulse only, which GATE88 can't start from.")
    t = beats[-1][0]; times = [None] * len(beats)
    for k in range(len(beats) - 1, -1, -1): times[k] = t; t -= datetime.timedelta(milliseconds=beats[k][1])
    fn = datetime.datetime.now().strftime("moonring-beats-%Y%m%d-%H%M.csv")
    with open(fn, "w") as fh:
        fh.write("time,kind,value,unit,device\n")
        for (_, rr), tm in zip(beats, times): fh.write(f"{tm.isoformat(timespec='milliseconds')},IBI,{rr},ms,{(d.name or 'ring').replace(',', ' ')}\n")
    print(f"Saved {len(beats)} beats to {fn}. In MOONSHINE: SIGNAL > Import a file.")
asyncio.run(main())
