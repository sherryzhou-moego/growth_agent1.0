import subprocess, wave, json, base64, os
A, C = 'Samantha', 'Daniel'
LINES = [
 ('ai', "Hi, is this Ryan? This is the AI assistant at KLOS Fine Pet Salon. You just started a booking on our website for Cooper, so I’m calling to help you finish it. Is now a good time?",
        "Hi, is this Ryan? This is the A.I. assistant at Close Fine Pet Salon. You just started a booking on our website for Cooper, so I'm calling to help you finish it. Is now a good time?"),
 ('client', "Oh, wow, that was quick. Yeah, sure. I got stuck on the form. How much is a full groom for a golden?", None),
 ('ai', "For a Golden Retriever Cooper’s size, a Full Groom is $137, and as a new client you get $25 off the first one.",
        "For a Golden Retriever Cooper's size, a Full Groom is one hundred thirty-seven dollars, and as a new client, you get twenty-five dollars off the first one."),
 ('client', "Okay. And how long does it take?", None),
 ('ai', "Plan on about three hours. We groom one dog at a time, and we’ll text you as soon as he’s ready.", None),
 ('client', "Nice. Can I pick the groomer?", None),
 ('ai', "Of course. Taya has Thursday at 10:30, and Gracie has Friday at 2:00. Both are wonderful with big, fluffy coats.",
        "Of course. Taya has Thursday at ten thirty, and Gracie has Friday at two. Both are wonderful with big, fluffy coats."),
 ('client', "Let’s do Thursday with Taya.", "Let's do Thursday, with Taya."),
 ('ai', "Done. Cooper is booked with Taya this Thursday at 10:30 for a Full Groom, with your $25 new-client offer applied. I’ll text you a confirmation right now.",
        "Done. Cooper is booked with Taya, this Thursday at ten thirty, for a Full Groom, with your twenty-five dollar new client offer applied. I'll text you a confirmation right now."),
 ('client', "Perfect. Thanks.", None),
 ('ai', "Thank you, Ryan. We look forward to meeting Cooper.", None),
]
SR = 22050
frames = b''; out = []; t = 0.3
frames += b'\0\0' * int(SR * 0.3)
for i, (who, text, spoken) in enumerate(LINES):
    sp = (spoken or text).replace('’', "'")
    subprocess.run(['say', '-v', A if who == 'ai' else C, '-r', '178' if who == 'ai' else '185', '-o', f'l{i}.aiff', sp], check=True)
    subprocess.run(['afconvert', '-f', 'WAVE', '-d', f'LEI16@{SR}', '-c', '1', f'l{i}.aiff', f'l{i}.wav'], check=True)
    w = wave.open(f'l{i}.wav'); d = w.readframes(w.getnframes()); w.close()
    # trim trailing/leading silence
    import array
    a = array.array('h', d); th = 200
    s = next((k for k, v in enumerate(a) if abs(v) > th), 0); e = len(a) - next((k for k, v in enumerate(reversed(a)) if abs(v) > th), 0)
    a = a[max(0, s - 400): min(len(a), e + 800)]
    out.append({'who': who, 't': round(t, 2), 'text': text})
    frames += a.tobytes(); t += len(a) / SR
    gap = 0.45 if who == 'ai' else 0.38
    frames += b'\0\0' * int(SR * gap); t += gap
w = wave.open('call.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(frames); w.close()
subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac@16000', '-b', '20000', '-c', '1', 'call.wav', 'call.m4a'], check=True)
dur = len(frames) / 2 / SR
json.dump({'dur': round(dur, 2), 'lines': out}, open('lines.json', 'w'), ensure_ascii=False, indent=1)
b = base64.b64encode(open('call.m4a', 'rb').read()).decode()
open('call.b64', 'w').write(b)
print('dur', dur, 'm4a', os.path.getsize('call.m4a'), 'b64', len(b))
for o in out: print(o['t'], o['who'], o['text'][:40])
