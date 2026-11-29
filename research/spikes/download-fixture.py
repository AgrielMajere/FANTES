"""Fetch the attributed glTF conformance fixture, never a FANTES character."""
import hashlib
from pathlib import Path
import urllib.request

URL = 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/CesiumMan/glTF-Binary/CesiumMan.glb'
EXPECTED = 'b7001eaeea8254bd44773bcd247e78696d94169388fbb2a1800fc69434e777d9'
ROOT = Path(__file__).resolve().parent
with urllib.request.urlopen(URL, timeout=60) as response:
    data = response.read()
if hashlib.sha256(data).hexdigest() != EXPECTED:
    raise SystemExit('Fixture changed upstream; review its new version before use.')
for dest in [ROOT / 'public/CesiumMan.glb', ROOT / 'godot/CesiumMan.glb']:
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_bytes(data)
print(f'Validated fixture: {len(data)} bytes, SHA-256 {EXPECTED}')
