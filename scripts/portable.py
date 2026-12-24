"""Cut an ordered list of source ranges locally. No external skill scripts run."""
import subprocess
def assemble(source, ranges, output, audio):
    chains,inputs=[],[]
    for i,pair in enumerate(ranges.split(',')):
        start,end=map(float,pair.split('-'))
        chains.append(f'[0:v:0]trim=start={start}:end={end},setpts=PTS-STARTPTS[v{i}]')
        inputs.append(f'[v{i}]')
        if audio:
            chains.append(f'[0:a:0]atrim=start={start}:end={end},asetpts=PTS-STARTPTS[a{i}]')
            inputs.append(f'[a{i}]')
    n=len(ranges.split(','))
    chains.append(''.join(inputs)+f'concat=n={n}:v=1:a={int(audio)}[video]'+('[audio]' if audio else ''))
    args=['ffmpeg','-nostdin','-v','error','-i',str(source),'-filter_complex',';'.join(chains),'-map','[video]']
    if audio: args+=['-map','[audio]','-c:a','aac']
    subprocess.run(args+['-c:v','libx264','-crf','16','-pix_fmt','yuv420p',str(output)],check=True)
